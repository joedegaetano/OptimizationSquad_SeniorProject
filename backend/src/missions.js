// Expected program output for each mission, in task order.
module.exports = {
  MISSION_ANSWERS: [
    "55",
    "Starting coolant at level 10\nDraining coolant...level 9\nDraining coolant...level 8\nDraining coolant...level 7\nDraining coolant...level 6\nDraining coolant...level 5\nDraining coolant...level 4\nCoolant stablized!",
    "Checking hardware register...\nError detected! Realigning...\nAlignment verified!\nFinal register value: 4",
    "Current source: Main Generator\nNew source: Emergency Battery\nPower online: true",
    "Telemetry restored!\nX: 100\nY: 200\nZ: 300",
    "Clean fuel stream: fuel fuel fuel fuel",
    "Fuse0:OK\nFuse1:OK\nFuse2:OK\nFuse3:OK\nFuse4:OK",
    "Starting engine ignition...\nERROR: Engine system failure!\nEngine safely shut down.\nControl system remains online.",
  ],

  // Mission objective shown to the player, used to give the AI assistant context.
  MISSION_OBJECTIVES: [
    "MISSION OBJECTIVE: Replace the comment in the welding function with the one C++ statement that restores 25 oxygen points. Use += to add to the existing oxygenLevel value; do not use = to replace it. Run the program with EXECUTE. REMEMBER: = replaces a value, += adds to the current value, and == only compares values.",
    "MISSION OBJECTIVE: Stabilize the ship's reactor by draining excess coolant until the temperature reaches a safe operating level. Create a while loop that repeatedly decreases the coolant level by 1 while it remains above the SAFE_LIMIT, then verify that the coolant stabilizes at level 4.",
    "MISSION OBJECTIVE: Repair the ship's hardware register by detecting the active error flag and enabling the communications dish alignment bit. Clear the error flag using bitwise operations, then verify that the alignment bit is successfully enabled. The required alignment needed is value 4 (00000100).",
    "MISSION OBJECTIVE: Restore the ship's power by redirecting the activeGrid pointer from the offline Main Generator to the online Emergency Battery. Use the correct memory address to reroute the pointer, then verify that the emergency power source is online.",
    "MISSION OBJECTIVE: Restore the corrupted navigation coordinates. Read the fresh X, Y, and Z values, then create a new Coordinate object and assign it to currentPosition. Execute the program to verify the restored coordinates.",
    "MISSION OBJECTIVE: The fuel data stream is contaminated with invalid dust entries. Use stringstream to filter out the contaminated data and rebuild a clean stream containing only fuel entries separated by spaces.",
    "MISSION OBJECTIVE: Several fuses in the ship's power system have blown and need replacing. Use a vector to replace the damaged fuses at the specified indexes and restore the power system.",
    "MISSION OBJECTIVE: The engine ignition sequence has encountered a critical system failure that could jeopardize the ship. Complete the try-catch structure to detect the error, safely shut down the engine, and keep the control system online.",
  ],
};
