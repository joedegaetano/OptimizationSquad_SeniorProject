/* Main page for the C++ puzzle game
   Manages tutorial progression, exercises, live missions
   Player progress, code execution, and mission completion.
    */
import "./Puzzle.css";

// React hooks and navigation
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Authentication and Monaco Editor
import { useAuth0 } from "@auth0/auth0-react";
import { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";

// Shared application services
import { applyVolume, getMuted, setMuted as saveMuted } from "../../services/volume.js";
import { MASCOT_COSTUMES } from "../../services/cosmetics.js";

// Shared application components
import TopRightControls from "../../components/TopRightControls.jsx";

// User progress and profile contexts
import { useProgress } from "../../context/ProgressContext.js";
import { useUserProfile } from "../../context/UserProfileContext.js";

// Puzzle page components
import {MissionStatusTracker, ExercisePanel, MissionPanel, TutorialBody,} from "./PuzzleComponents.jsx";

// Task and tutorial content
import {taskContents, cppConcepts, tutorialContents, exerciseContents, missionContents,} from "./puzzleData.js";

// Videos, music and mascot assets
import {missionVideoMap, backgroundMusicMap, tutorialBackgroundVideo, mascotRobot, mascotFail, mascotSuccess, introVideo,} from "./puzzleMedia.js";

// Reusable puzzle helper function
import { getStarterCode } from "./puzzleHelpers.js";

// Configure the Monaco Editor
loader.config({ monaco });

// Backend API address
const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

const TOTAL_TASKS = taskContents.length;
const COURSE_ID = "mars-operations";


//********* Main Puzzle Component **********/
export default function Puzzle() {
  const navigate = useNavigate();
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();

  const {
    loadProgress,
    saveProgress,
    recordAttempt,
  } = useProgress();

  const { profile, setProfile } = useUserProfile();
  const mascotCostume = MASCOT_COSTUMES[profile?.equipped?.mascot];

  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);

  const [completedTaskIndex, setCompletedTaskIndex] = useState(() => {
    const saved = localStorage.getItem("completedTaskIndex");
    return saved !== null ? Number(saved) : 0;
  });

  const [showIntroScene, setShowIntroScene] = useState(
    localStorage.getItem("introSeen") !== "true"
  );

  const [isIntroFading, setIsIntroFading] = useState(false);
  const [displayedTutorialText, setDisplayedTutorialText] = useState("");

  const [completedTutorials, setCompletedTutorials] = useState(() => {
    const saved = localStorage.getItem("completedTutorials");
    return saved ? JSON.parse(saved) : [];
  });

  const [showMissionScene, setShowMissionScene] = useState(false);
  const [videoState, setVideoState] = useState("default");
  const [mascotState, setMascotState] = useState("default");
  const [mascotReactionKey, setMascotReactionKey] = useState(0);
  const [exercisePassed, setExercisePassed] = useState(false);
  const [exerciseAnswers, setExerciseAnswers] = useState({});

  const [missionInput, setMissionInput] = useState("");
  const [missionPassed, setMissionPassed] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);

  const [hintsAvailable, setHintsAvailable] = useState(0);
  const [hintsShown, setHintsShown] = useState(0);
  // The assistant's explanation of the most recent failed run; cleared on a new run or task.
  const [assistantMessage, setAssistantMessage] = useState("");
  const [muted, setMuted] = useState(getMuted);

  const toggleMuted = () => {
    setMuted(!muted);
    saveMuted(!muted);
  };

  const [terminalOutput, setTerminalOutput] = useState([
    "Mission systems online...",
    "Awaiting Mission Command transmission.",
  ]);

  const currentTask = taskContents[currentTaskIndex];
  const currentConcept = cppConcepts[currentTaskIndex];
  const currentTutorial = tutorialContents[currentTaskIndex];

  const tutorialPreviouslyCompleted =
    completedTutorials.includes(currentTaskIndex);

  const currentExercise = exerciseContents[currentTaskIndex];
  const currentMission = missionContents[currentTaskIndex];

  const currentMissionVideo =
    missionVideoMap[currentTaskIndex]?.[videoState] ?? introVideo;

  const currentTaskMusic = backgroundMusicMap[currentTaskIndex];

  const tutorialDisplayText = tutorialPreviouslyCompleted
    ? currentTutorial.text
    : displayedTutorialText;

  useEffect(() => {
    if (!isAuthenticated) {
      // oxlint-disable-next-line react/set-state-in-effect
      setProgressLoaded(true);
      return;
    }

    let cancelled = false;

    loadProgress(COURSE_ID).then((serverProgress) => {
      if (cancelled) {
        return;
      }

      if (serverProgress) {
        setCurrentTaskIndex(serverProgress.currentTaskIndex);
        setCompletedTaskIndex(serverProgress.completedTaskIndex);
        setCompletedTutorials(serverProgress.completedTutorials);
        setShowIntroScene(!serverProgress.introSeen);
      }

      // oxlint-disable-next-line react/set-state-in-effect
      setProgressLoaded(true);
    });

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, loadProgress]);

  async function saveCurrentProgress(updates) {
    if (!isAuthenticated) {
      return;
    }

    try {
      await saveProgress(COURSE_ID, updates);
    } catch (error) {
      console.error("Unable to save puzzle progress:", error);
    }
  }

  function recordTaskAttempt(taskIndex, attempt) {
    if (!isAuthenticated) {
      return;
    }

    recordAttempt(COURSE_ID, taskIndex, attempt).catch((error) => {
      console.error("Unable to record task attempt:", error);
    });
  }

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setMissionInput(getStarterCode(currentMission));
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTaskIndex, currentMission]);

  useEffect(() => {
    const alreadyCompleted = completedTutorials.includes(currentTaskIndex);

    if (!progressLoaded || alreadyCompleted) {
      return;
    }

    // Reset task-specific state when the selected task changes.
    // oxlint-disable-next-line react/set-state-in-effect
    setShowMissionScene(false);
    setExercisePassed(false);
    setExerciseAnswers({});
    setMissionPassed(false);

    setTerminalOutput([
      `Task ${currentTask.taskNumber} loaded: ${currentTask.title}`,
      "Awaiting Mission Command transmission.",
    ]);

    let characterIndex = 0;

    const interval = window.setInterval(() => {
      characterIndex += 1;

      setDisplayedTutorialText(
        currentTutorial.text.slice(0, characterIndex)
      );

      if (characterIndex >= currentTutorial.text.length) {
        window.clearInterval(interval);

        setTerminalOutput((previous) => [
          ...previous,
          "Mission Command transmission complete.",
        ]);
      }
    }, 25);

    return () => window.clearInterval(interval);
  }, [
    currentTaskIndex,
    completedTutorials,
    currentTask.taskNumber,
    currentTask.title,
    currentTutorial.text,
    progressLoaded,
  ]);

  useEffect(() => {
    if (mascotState === "default") {
      return;
    }

    const timeout = window.setTimeout(() => {
      setMascotState("default");
    }, 3000);

    return () => window.clearTimeout(timeout);
  }, [mascotState, mascotReactionKey]);

  useEffect(() => {
    setHintsAvailable(0);
    setAssistantMessage("");
    setHintsShown(0);
  }, [currentTaskIndex]);

  const showMascotReaction = (reaction) => {
    setMascotState(reaction);

    // Force the GIF to restart, even if the same reaction happens twice.
    setMascotReactionKey((previous) => previous + 1);
  };

  const handleRevealHint = () => {
    if (hintsShown >= hintsAvailable) {
      return;
    }

    const nextHintIndex = hintsShown;
    const nextHint = currentMission.hints[nextHintIndex];

    setHintsShown((previous) => previous + 1);

    setTerminalOutput((previous) => [
      ...previous,
      `---------- HINT ${nextHintIndex + 1} ----------`,
      `[MISSION ASSISTANT] ${nextHint}`,
    ]);
  };

  const handleExerciseSubmit = () => {
    if (!currentExercise) {
      return;
    }

    const selectableParts = currentExercise.codeParts.filter(
      (part) => part.type === "select"
    );

    const allAnswered = selectableParts.every(
      (part) => exerciseAnswers[part.id]
    );

    if (!allAnswered) {
      setTerminalOutput((previous) => [
        ...previous,
        "> training module submitted",
        "[WARNING] Complete all code selections before submitting.",
      ]);
      return;
    }

    const allCorrect = selectableParts.every(
      (part) => exerciseAnswers[part.id] === part.correct
    );

    if (allCorrect) {
      setExercisePassed(true);
      showMascotReaction("success");

      const updatedTutorials = [
        ...new Set([
          ...completedTutorials,
          currentTaskIndex,
        ]),
      ];

      setCompletedTutorials(updatedTutorials);

      localStorage.setItem(
        "completedTutorials",
        JSON.stringify(updatedTutorials)
      );

      saveCurrentProgress({ completedTutorials: updatedTutorials });

      recordTaskAttempt(currentTaskIndex, {
        status: "completed",
        score: 1,
        answers: exerciseAnswers,
      });

      setShowMissionScene(true);
      setVideoState("default");

      setTerminalOutput((previous) => [
        ...previous,
        "> training module submitted",
        "[SUCCESS] Training simulation passed.",
        "[MISSION COMMAND] Proceed to the mission objective.",
      ]);
    } else {
      showMascotReaction("failure");

      recordTaskAttempt(currentTaskIndex, {
        status: "failed",
        score: 0,
        answers: exerciseAnswers,
      });

      setTerminalOutput((previous) => [
        ...previous,
        "> training module submitted",
        "[ERROR] Training simulation failed.",
        "[HINT] Review the C++ concept and try again.",
      ]);
    }
  };

  const handleCompleteTask = () => {
    const nextTask = currentTaskIndex + 1;

    if (nextTask >= TOTAL_TASKS) {
      setTerminalOutput((previous) => [
        ...previous,
        "[MISSION COMPLETE] All ship systems restored.",
      ]);
      return;
    }

    // Completion is decided by the backend; this only moves to the next task.
    setCurrentTaskIndex(nextTask);
    saveCurrentProgress({ currentTaskIndex: nextTask });
  };

  if (showIntroScene) {
    return (
      <main
        className={`intro-scene-page ${
          isIntroFading ? "intro-scene-page--fade-out" : ""
        }`}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && isIntroFading) {
            localStorage.setItem("introSeen", "true");
            saveCurrentProgress({ introSeen: true });
            setShowIntroScene(false);
          }
        }}
      >
        <video
          ref={applyVolume}
          muted={muted}
          className="intro-video"
          autoPlay
          playsInline
          onEnded={() => setIsIntroFading(true)}
        >
          <source src={introVideo} type="video/mp4" />
        </video>
      </main>
    );
  }

  const handleMissionSubmit = async () => {
    if (!currentMission) {
      return;
    }

    setAssistantMessage("");
    setTerminalOutput((previous) => [
      ...previous,
      "> compiling and running...",
    ]);

    let result;

    try {
      const response = await fetch(
        `${API_URL}/api/progress/${COURSE_ID}/tasks/${currentTaskIndex}/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${await getAccessTokenSilently()}`,
          },
          body: JSON.stringify({ source: missionInput }),
        }
      );

      result = await response.json();

      if (!response.ok) {
        showMascotReaction("failure");

        setHintsAvailable((previous) =>
          Math.min(currentMission.hints.length, previous + 1)
        );

        setTerminalOutput((previous) => [
          ...previous,
          `[ERROR] Could not run code: ${
            result.message || "Code execution failed"
          }`,
        ]);

        return;
      }
    } catch (error) {
      showMascotReaction("failure");

      setHintsAvailable((previous) =>
        Math.min(currentMission.hints.length, previous + 1)
      );

      setTerminalOutput((previous) => [
        ...previous,
        `[ERROR] Could not run code: ${error.message}`,
      ]);

      return;
    }

    const output = (result.output || "").replace(/\r/g, "").trim();

    setTerminalOutput((previous) => [
      ...previous,
      ...(output ? output.split("\n") : []),
      ...(result.errorCode
        ? [`[${result.errorCode}] exit code ${result.exitCode}`]
        : []),
    ]);

    const isCorrect = result.passed;

    if (isCorrect) {
      setMissionPassed(true);
      setVideoState("success");
      showMascotReaction("success");

      // Mark the tutorial as completed.
      const updatedTutorials = [
        ...new Set([
          ...completedTutorials,
          currentTaskIndex,
        ]),
      ];

      setCompletedTutorials(updatedTutorials);

      localStorage.setItem(
        "completedTutorials",
        JSON.stringify(updatedTutorials)
      );

      saveCurrentProgress({ completedTutorials: updatedTutorials });

      setCompletedTaskIndex(result.completedTaskIndex);

      if (result.points !== undefined) {
        setProfile((previous) => ({
          ...previous,
          points: result.points,
        }));
      }

      localStorage.setItem(
        "completedTaskIndex",
        String(result.completedTaskIndex)
      );

      setTerminalOutput((previous) => [
        ...previous,
        "> mission command executed",
        "[SUCCESS] Mission objective completed.",
      ]);

      window.setTimeout(handleCompleteTask, 5000);
    } else {
      setVideoState("failure");
      showMascotReaction("failure");

      setHintsAvailable((previous) =>
        Math.min(currentMission.hints.length, previous + 1)
      );

      setAssistantMessage(result.assistantInput ?? "");

      setTerminalOutput((previous) => [
        ...previous,
        "> mission command executed",
        "[ERROR] Mission objective failed, try a HINT.",
      ]);
    }
  };

  const showAssistantMessage = () => {
    if (!assistantMessage) {
      return;
    }
    setTerminalOutput((previous) => [
      ...previous,
      ...`[ASSISTANT] ${assistantMessage}`.split("\n").filter(Boolean),
    ]);
    setAssistantMessage("");
  };

  const returnToTutorial = () => {
    setShowMissionScene(false);
    setDisplayedTutorialText(currentTutorial.text);
    setExercisePassed(false);
  };

  return (
    <main className="puzzle-page">
      <header className="puzzle-header">
        <div className="puzzle-header__left">
          <button
            type="button"
            className="puzzle-back"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            title="Back"
          >
            <span className="puzzle-back__icon" aria-hidden="true">
              ←
            </span>
          </button>

          <h1 className="puzzle-title">LOOP &amp; LEARN C++</h1>
        </div>

        <div className="puzzle-header__center">
          <MissionStatusTracker
            currentIndex={currentTaskIndex}
            completedIndex={completedTaskIndex}
            onTaskSelect={setCurrentTaskIndex}
          />
        </div>

        <div className="puzzle-header__right page-top-controls">
          <TopRightControls />
        </div>
      </header>

      <div className="task-row">
        <div className="task-card">
          <div className="task-card__subtitle">
            TASK {currentTask.taskNumber} - {currentTask.location}
          </div>

          <div className="task-card__title">
            {currentTask.title}
          </div>

          <div className="task-card__description">
            {currentTask.description}
          </div>
        </div>

        <div className="concept-card">
          <div className="concept-card__subtitle">
            C++ CONCEPT {currentConcept.cppConcept}
          </div>

          <div className="concept-card__title">
            {currentConcept.title}
          </div>

          <div className="concept-card__description">
            {currentConcept.description}
          </div>
        </div>
      </div>

      <section className="puzzle-body">
        <div className="puzzle-left">
          <div className="input-panel">
            {!exercisePassed ? (
              <ExercisePanel
                exercise={currentExercise}
                answers={exerciseAnswers}
                setAnswers={setExerciseAnswers}
                onSubmit={handleExerciseSubmit}
                showSkipTutorial={
                  tutorialPreviouslyCompleted &&
                  !showMissionScene &&
                  !exercisePassed &&
                  !missionPassed
                }
                onSkipTutorial={() => {
                  setDisplayedTutorialText(currentTutorial.text);
                  setExercisePassed(true);
                  setShowMissionScene(true);
                  setVideoState("default");

                  setTerminalOutput((previous) => [
                    ...previous,
                    "[INFO} Tutorial and training module skipped.",
                    "[MISSION COMMAND] Proceed to the mission objective.",
                  ]);
                }}
              />
            ) : !missionPassed ? (
              <MissionPanel
                mission={currentMission}
                value={missionInput}
                setValue={setMissionInput}
                onSubmit={handleMissionSubmit}
                returnToTutorial={returnToTutorial}
                hintsAvailable={hintsAvailable}
                hintsShown={hintsShown}
                onRevealHint={handleRevealHint}
              />
            ) : (
              <div className="exercise-locked">
                <div className="exercise-locked__icon">◇</div>
                <div className="exercise-locked__title">
                  MISSION COMPLETE
                </div>
                <div className="exercise-locked__text">
                  Preparing the next task...
                </div>
              </div>
            )}
          </div>

          <div className="bottom-row">
            <div
              className="output-panel"
              role="log"
              aria-label="Mission terminal output"
            >
              {terminalOutput.map((line, index) => (
                <div
                  className="terminal-line"
                  key={`${index}-${line}`}
                >
                  <span className="terminal-prompt">
                    {line.startsWith(">") ? "" : "$"}
                  </span>
                  <span>{line}</span>
                </div>
              ))}

              <div className="terminal-cursor-line">
                <span className="terminal-prompt">&gt;</span>
                <span
                  className="terminal-cursor"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div
              className="mascot-panel"
              aria-label="Coding assistant mascot"
            >
              <div
                className={`mascot-figure${assistantMessage ? " mascot-figure--talking" : ""}`}
                {...(assistantMessage && {
                  role: "button",
                  tabIndex: 0,
                  title: "The assistant has a tip for you",
                  onClick: showAssistantMessage,
                  onKeyDown: (event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      showAssistantMessage();
                    }
                  },
                })}
              >
                <img
                  key={`${mascotState}-${mascotReactionKey}`}
                  className="mascot-image"
                  src={
                    mascotState === "success"
                      ? mascotSuccess
                      : mascotState === "failure"
                        ? mascotFail
                        : mascotRobot
                  }
                  alt={
                    mascotState === "success"
                      ? "Robot happy"
                      : mascotState === "failure"
                        ? "Robot disappointed"
                        : "Cute robot coding assistant"
                  }
                />

                {mascotCostume && (
                  <img
                    className="mascot-costume"
                    src={mascotCostume}
                    alt=""
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="scene-panel">
          <div className="scene-content">
            {showMissionScene ? (
              <>
                <video
                  key={`${currentTaskIndex}-${videoState}`}
                  ref={applyVolume}
                  muted={muted}
                  className="mission-video"
                  autoPlay
                  loop
                  playsInline
                >
                  <source src={currentMissionVideo} type="video/mp4" />
                </video>

                <audio
                  key={currentTaskIndex}
                  ref={applyVolume}
                  muted={muted}
                  autoPlay
                  loop
                  src={currentTaskMusic}
                />

                <button
                  type="button"
                  className="mute-toggle"
                  onClick={toggleMuted}
                  aria-pressed={muted}
                  aria-label={muted ? "Unmute sound" : "Mute sound"}
                  title={muted ? "Unmute" : "Mute"}
                >
                  {muted ? "🔇" : "🔊"}
                </button>
              </>
            ) : (
              <div className="transmission">
                <audio
                  key={currentTaskIndex}
                  ref={applyVolume}
                  muted={muted}
                  src={tutorialBackgroundVideo}
                  autoPlay
                  loop
                />

                <div className="transmission__header">
                  <div>
                    <div className="transmission__signal">
                      INCOMING TRANSMISSION
                    </div>

                    <div className="transmission__sender">
                      {currentTutorial.sender}
                    </div>
                  </div>

                  <div className="transmission__id">
                    {currentTutorial.transmissionId}
                  </div>
                </div>

                <div className="transmission__divider" />

                <div className="transmission__title">
                  {currentTutorial.title}
                </div>

                <div className="transmission__body">
                  <TutorialBody text={tutorialDisplayText} />

                  {currentTutorial.resourceUrl && (
                    <div className="transmission__resource">
                      <span className="transmission__reosource-label">
                        ADDITIONAL RESOURCE
                      </span>

                      <a
                        href={currentTutorial.resourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transmission__resource-link"
                      >
                        {currentTutorial.resourceLabel || "OPEN REOURCE ↦"}
                      </a>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

/*** FALL 2026 CIS4914
 * 
 * MEMBERS:
 * Kathy Matos 
 * Joseph Degaetano
 * Christian Luddy
 * Eddy Chen
 * 
 * ADVISOR:
 * George (Nick) Heitzman
 * 
 * Thank you all!! :)
 ***/
