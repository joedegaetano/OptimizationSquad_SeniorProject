const Docker = require('dockerode');

const docker = new Docker();

const COMPILE_TIMEOUT = 30;
const RUN_TIMEOUT = 3;
const TOTAL_TIMEOUT = 40;
const MAX_SOURCE_LENGTH = 8192;
const MAX_OUTPUT_LENGTH = 8192;

function decodeDockerLogs(logs) {
    const output = [];
    let offset = 0;

    while (offset + 8 <= logs.length) {
        const frameLength = logs.readUInt32BE(offset + 4);
        const frameEnd = offset + 8 + frameLength;

        if (frameEnd > logs.length) {
            break;
        }

        output.push(logs.subarray(offset + 8, frameEnd));
        offset = frameEnd;
    }

    return Buffer.concat(output).toString('utf8');
}

async function runCpp(source){
    if(typeof source !== 'string'){
        throw new TypeError(`Source must be a string`);
    }

    if(source.length >= MAX_SOURCE_LENGTH){
        throw new Error(`Source code too long, maximum ${MAX_SOURCE_LENGTH} characters`);
    }

    let container = null;
    let timer;

    try{
        container = await docker.createContainer({
            Image: "gcc:14",
            User: "65534:65534",
            Tty: false,
            AttachStdout: true,
            AttachStderr: true,
            AttachStdin: false,
            OpenStdin: false,

            Cmd: [
                "sh", "-c", `
                    printf '%s' '${Buffer.from(source, 'utf8').toString('base64')}' \
                        | base64 -d > /tmp/main.cpp || exit 125

                    timeout -k 1s ${COMPILE_TIMEOUT}s \
                        g++ -std=c++20 -O0 /tmp/main.cpp -o /tmp/program

                    status=$?
                    if [ "$status" -ne 0 ]; then
                        if [ "$status" -eq 124 ]; then
                            printf '%s\n' '__COMPILE_TIMEOUT__' >&2
                        fi
                        exit "$status"
                    fi

                    timeout -k 1s ${RUN_TIMEOUT}s sh -c '
                        /tmp/program
                        status=$?
                        if [ "$status" -eq 0 ]; then
                            exit 0
                        fi
                        exit 1
                    '
                    status=$?
                    if [ "$status" -eq 124 ]; then
                        printf '%s\n' '__RUN_TIMEOUT__' >&2
                    fi
                    exit "$status"
                `
            ],

            HostConfig: {
                // "runsc" (gVisor) on the server for a stronger sandbox; plain "runc" locally.
                Runtime: process.env.CODE_RUNNER_RUNTIME || "runc",
                NetworkMode: "none",
                Memory: 2 * 1024 ** 3,
                MemorySwap: 2 * 1024 ** 3,
                NanoCpus: 5e8, // half a CPU core per run
                PidsLimit: 64,
                ReadonlyRootfs: true,
                CapDrop: ["ALL"],
                SecurityOpt: ["no-new-privileges"],
                Tmpfs: {
                    "/tmp": "rw,exec,nosuid,nodev,size=256m,mode=1777"
                },
                LogConfig: {
                    Type: "local",
                    Config: {
                        "max-size": "64k",
                        "max-file": "1",
                        "compress": "false"
                    }
                }
            }
        })

        await container.start();

        const result = await Promise.race([
            container.wait({ condition: "not-running" }).then(data => ({
                exitCode: data.StatusCode,
                timedOut: data.StatusCode === 124
            })),

            new Promise(resolve => {
                timer = setTimeout(() => {
                    resolve({
                        exitCode: null,
                        timedOut: true
                    })
                }, TOTAL_TIMEOUT * 1000);
            })
        ])

        clearTimeout(timer);

        if (result.timedOut){
            await container.kill().catch(()=>{});
            await container.wait({ condition: "not-running" }).catch(()=>{});
        }

        const logs = await container.logs({
            stdout: true,
            stderr: true,
            follow: false
        });
        const output = decodeDockerLogs(logs);
        const compileTimedOut = output.includes('__COMPILE_TIMEOUT__');
        const runTimedOut = output.includes('__RUN_TIMEOUT__');
        const cleanOutput = output
            .replace('__COMPILE_TIMEOUT__', '')
            .replace('__RUN_TIMEOUT__', '')
            .trim();

        return {
            ...result,
            success: !result.timedOut && result.exitCode === 0,
            errorCode: compileTimedOut
                ? 'COMPILE_TIMEOUT'
                : runTimedOut
                    ? 'RUN_TIMEOUT'
                    : result.timedOut
                        ? 'TIME_LIMIT_EXCEEDED'
                : result.exitCode === 0
                    ? null
                    : result.exitCode === 137
                        ? 'PROCESS_KILLED'
                        : 'EXECUTION_FAILED',
            output: cleanOutput.slice(0, MAX_OUTPUT_LENGTH)
        };
    } finally {
        clearTimeout(timer);

        if(container){
            await container.remove({ force:true }).catch(()=>{});
        }
    }
}

module.exports = { runCpp }
