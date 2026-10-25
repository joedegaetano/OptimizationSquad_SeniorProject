import "./Puzzle.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

import mascotRobot from "../../assets/mascot_default_animation.gif";
import testVideo from "../../assets/intro_scene_interim.mp4"
import TopRightControls from "../../components/TopRightControls.jsx";
import { useProgress } from "../../context/ProgressContext.js";

const TRACKER_LABELS = [
  "HULL",
  "REACTOR",
  "COMMS",
  "POWER",
  "NAV",
  "FUEL",
  "FUSES",
  "LIFTOFF",
];

const TOTAL_TASKS = TRACKER_LABELS.length;
const COURSE_ID = "mars-operations";

function MissionStatusTracker({
                                currentIndex = 0,
                                completedIndex = 0,
                                onTaskSelect,
                              }) {
  const clampedCompleted = Math.max(
      0,
      Math.min(TOTAL_TASKS - 1, completedIndex)
  );

  const progressScale =
      TOTAL_TASKS <= 1 ? 0 : clampedCompleted / (TOTAL_TASKS - 1);

  return (
      <section className="trackerSection" aria-label="Mission Status Tracker">
        <div className="trackerSection__title">Mission Status Tracker</div>

        <div className="trackerSection__frame trackerSection__frame--oval">
          <nav className="tracker" aria-label="Task progress">
            <ol
                className="tracker__rail"
                style={{ "--progress-scale": progressScale }}
            >
              {TRACKER_LABELS.map((label, i) => {
                const isDone = i < completedIndex;
                const isActive = i === currentIndex;
                const isUnlocked = i <= completedIndex;

                return (
                    <li key={label} className="tracker__step">
                      <button
                          type="button"
                          disabled={!isUnlocked}
                          className={[
                            "tracker__dot",
                            isDone ? "tracker__dot--done" : "tracker__dot--todo",
                            isActive ? "tracker__dot--active" : "",
                            !isUnlocked ? "tracker__dot--locked" : "",
                          ].join(" ")}
                          onClick={() => {
                            if (isUnlocked) {
                              onTaskSelect(i);
                            }
                          }}
                          aria-label={`${label}: Task ${i + 1} of ${TOTAL_TASKS}${
                              isDone ? " completed" : isActive ? " current" : ""
                          }`}
                      />

                      <div className="tracker__label" aria-hidden="true">
                        {label}
                      </div>
                    </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </section>
  );
}

const taskContents = [
  {
    taskNumber: 1,
    location: "FORWARD AIRLOCK VESTIBULE",
    title: "SEAL THE HULL BREACH",
    description:
        "Check if oxygen levels are falling and run a patch routine to stop it.",
  },
  {
    taskNumber: 2,
    location: "REACTOR BAY",
    title: "PURGE THE MAIN REACTOR CORE",
    description:
        "Coolant must be drained continuously until the temperature levels drop below a safe threshold.",
  },
  {
    taskNumber: 3,
    location: "SPINE OF THE SHIP",
    title: "ALIGN THE COMMUNICATIONS DISH",
    description:
        "Hardware realignment required, readings must display value 00000100 (4).",
  },
  {
    taskNumber: 4,
    location: "POWER CORRIDOR",
    title: "BYPASS THE SEVERED POWER GRID",
    description:
        "The primary power pathway is blocked. Manually reroute the flow to a temporary destination.",
  },
  {
    taskNumber: 5,
    location: "THE COCKPIT",
    title: "RECALIBRATE THE NAVIGATION COMPUTER",
    description:
        "The navigation console needs structured coordinate data bundles passed into it cleanly.",
  },
  {
    taskNumber: 6,
    location: "REAR FUEL BAY",
    title: "REPAIR THE FUEL PRESSURIZATION PUMP",
    description:
        "The pump is jammed with contaminated material and fuel. Clean out the contaminated data stream.",
  },
  {
    taskNumber: 7,
    location: "OUTSIDE THE SHIP",
    title: "REPLACE THE EXTERNAL IGNITION FUSES",
    description:
        "Remove broken hardware units from a sequential bank of items and drop in replacements.",
  },
  {
    taskNumber: 8,
    location: "THE COCKPIT",
    title: "IGNITE THE MAIN ENGINES FOR LIFTOFF",
    description:
        "Launch the repaired ship. Damaged engines or critical faults will throw errors to prevent failure.",
  },
];

const cppConcepts = [
  {
    cppConcept: 1,
    title: "Conditionals • if/else",
    description: "Check a condition, then choose which code path runs.",
  },
  {
    cppConcept: 2,
    title: "Iterations • while loops",
    description: "Repeat one or more actions until a condition is satisfied.",
  },
  {
    cppConcept: 3,
    title: "Bitwise Operations",
    description: "Use bit-level operations to represent values and outcomes.",
  },
  {
    cppConcept: 4,
    title: "Pointers and References (& and *)",
    description: "Work with memory addresses, references, and reassignment.",
  },
  {
    cppConcept: 5,
    title: "Object-Oriented Programming",
    description: "Use classes and structs to organize data and behavior.",
  },
  {
    cppConcept: 6,
    title: "File I/O • std::stringstream",
    description: "Read, parse, and modify data from a stream.",
  },
  {
    cppConcept: 7,
    title: "Arrays • std::vector",
    description: "Store and manipulate sequential collections of elements.",
  },
  {
    cppConcept: 8,
    title: "Error Handling • try/catch",
    description: "Catch failures and handle errors safely.",
  },
];

const tutorialContents = [
  {
    transmissionId: "MC-001",
    sender: "MISSION COMMAND",
    title: "HULL BREACH RESPONSE",
    text: `Your objective is to inspect the damaged hull system and determine which 
    conditional logic should be used to stop the oxygen loss.
    
    In C++, conditions allow your program to make decisions based on whether something is true or false. 
    The if statement runs code when a condition is true, else if checks another condition, and else runs when the previous conditions are false.

    Comparison Operators:
    == Equal to
    != Not equal to
    > Greater than
    < Less than
    >= Greater than or equal to
    <= Less than or equal to

    Remember: == compares values, while = assigns a value to a variable. 

    Select the appropriate response to output “Landing Approved!”`,
  },
  {
    transmissionId: "MC-002",
    sender: "MISSION COMMAND",
    title: "REACTOR CORE PROCEDURE",
    text: "Tutorial content for puzzle 2 goes here.",
  },
  {
    transmissionId: "MC-003",
    sender: "MISSION COMMAND",
    title: "COMMUNICATIONS PROCEDURE",
    text: "Tutorial content for puzzle 3 goes here.",
  },
  {
    transmissionId: "MC-004",
    sender: "MISSION COMMAND",
    title: "POWER GRID PROCEDURE",
    text: "Tutorial content for puzzle 4 goes here.",
  },
  {
    transmissionId: "MC-005",
    sender: "MISSION COMMAND",
    title: "NAVIGATION PROCEDURE",
    text: "Tutorial content for puzzle 5 goes here.",
  },
  {
    transmissionId: "MC-006",
    sender: "MISSION COMMAND",
    title: "FUEL SYSTEM PROCEDURE",
    text: "Tutorial content for puzzle 6 goes here.",
  },
  {
    transmissionId: "MC-007",
    sender: "MISSION COMMAND",
    title: "FUSE REPLACEMENT PROCEDURE",
    text: "Tutorial content for puzzle 7 goes here.",
  },
  {
    transmissionId: "MC-008",
    sender: "MISSION COMMAND",
    title: "LIFTOFF PROCEDURE",
    text: "Tutorial content for puzzle 8 goes here.",
  },
];

const exerciseContents = [
  {
    instructions:
        "Complete the conditional so the hull patch activates when oxygen is too low.",
    codeParts: [
      {
        type: "text",
        value: "int fuel = 80;\n\n",
      },
      {
        type: "text",
        value: "if (fuel ",
      },
      {
        type: "select",
        id: "conditionKeyword",
        options: ["-- select --", "<", ">=", "=="],
        correct: ">=",
      },
      {
        type: "text",
        value: "50) {\n\tcout << 'Landing Approved!'; \n} else { \n\tcout << 'Find more fuel!';\n} ",
      },
    ],
  },
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];

const missionContents = [
  {
    instructions:
      "Enter the command required to activate the emergency hull patch.",
    placeholder: "Type command here...",
    correctAnswer: "password",

    codeParts: [
      {
        type: "text",
        value: "#include <iostream>\nusing namespace std;\n\nint oxygenLevel = 30;\nbool isBreached =true;\n\n//TODO: COMPLETE THE WELDING FUNCTION\nvoid weldMore() {\n\t//(1) INCREASE oxygenLevel BY 25\n\t",
      },
      {
        type: "input",
        id: "passwordValue",
        correctAnswer: "password",
      },
    ],
  },
  null,
  null,
  null,
  null,
  null,
  null,
  null,
];

function ExercisePanel({
                         exercise,
                         answers,
                         setAnswers,
                         onSubmit,
                       }) {
  if (!exercise) {
    return (
        <div className="exercise-locked">
          <div className="exercise-locked__icon">◇</div>
          <div className="exercise-locked__title">TRAINING MODULE UNAVAILABLE</div>
          <div className="exercise-locked__text">
            Exercise content for this mission has not been added yet.
          </div>
        </div>
    );
  }

  return (
      <div className="exercise-panel">
        <div className="exercise-panel__header">
          {/* <div> */}
            <div className="exercise-panel__eyebrow">
              INTERACTIVE TRAINING MODULE
            </div>

            <div className="exercise-panel__instructions">
              {exercise.instructions}
            </div>
          {/* </div> */}

          <button
              type="button"
              className="exercise-submit"
              onClick={onSubmit}
          >
            SUBMIT
          </button>

          

        </div>

        <pre className="exercise-code">
        {exercise.codeParts.map((part, index) => {
          if (part.type === "text") {
            return <span key={`text-${index}`}>{part.value}</span>;
          }

          if (part.type === "select") {
            return (
                <select
                    key={part.id}
                    className="code-dropdown"
                    value={answers[part.id] || ""}
                    onChange={(event) => {
                      setAnswers((previous) => ({
                        ...previous,
                        [part.id]: event.target.value,
                      }));
                    }}
                >
                  {part.options.map((option) => (
                      <option
                          key={option}
                          value={option === "-- select --" ? "" : option}
                      >
                        {option}
                      </option>
                  ))}
                </select>
            );
          }

          return null;
        })}
      </pre>
      </div>
  );
}

function MissionPanel({
  mission,
  value: _value,
  setValue: _setValue,
  answers,
  setAnswers,
  onSubmit,
  returnToTutorial,
}) {
  if (!mission) {
    return (
      <div className="exercise-locked">
        <div className="exercise-locked__icon">◇</div>
        <div className="exercise-locked__title">
          MISSION UNAVAILABLE
        </div>

        <div className="exercise-locked__text">
          Mission content has not been added yet.
        </div>
      </div>
    );
  }

  return (
    <div className="exercise-panel">
      <div className="exercise-panel__header">
        <div>
          <div className="exercise-panel__eyebrow">
            LIVE MISSION OBJECTIVE
          </div>

          <div className="exercise-panel__instructions">
            {mission.instructions}
          </div>
        </div>

        <div className="mission-panel__buttons">
          <button
            type="button"
            className="exercise-submit"
            onClick={onSubmit}
          >
            EXECUTE
          </button>

          <button 
            type="button" 
            className="exercise-submit" 
            onClick={returnToTutorial}              
          > 
            VIEW TUTORIAL
          </button>
        </div>
      </div>

      <pre className="mission-code">
        {mission.codeParts?.map((part, index) => {
          if (part.type === "text") {
            return (
              <span key={index}>
                {part.value}
              </span>
            );
          }  
          if (part.type === "select") {
            return (
              <select
                key={part.id}
                className="code-dropdown"
                value={answers[part.id] ?? ""}
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [part.id]: e.target.value,
                  }))
                }
              >
                {part.options.map((option) => (
                  <option
                    key={option}
                    value={option === "-- select --" ? "" : option}
                  >
                    {option}
                  </option>
                ))}
              </select>
            );
          }
          if (part.type === "input") {
            return (
              <input 
                key={part.id}
                className="code-dropdown"
                type="text"
                value={answers[part.id] ?? ""}
                onChange={(e) =>
                  setAnswers((prev) => ({
                    ...prev,
                    [part.id]: e.target.value
                  }))
                }
                placeholder="Type your answer"
              />
            );
          }
        return null;
        })}
      </pre>
      
      {/* THIS ACCEPTS TEXT INPUT
      <textarea
        className="mission-input"
        value={value}
        placeholder={mission.placeholder}
        onChange={(e) => setValue(e.target.value)}
      /> */}
    </div>
  );
}

export default function Puzzle() {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth0();
  const {
    loadProgress,
    saveProgress,
    recordAttempt,
  } = useProgress();
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [completedTaskIndex, setCompletedTaskIndex] = useState(() => {
    const saved = localStorage.getItem("completedTaskIndex");
    return saved !== null ? Number(saved) : 0;
  });

  const [showIntroScene, setShowIntroScene] = useState(localStorage.getItem("introSeen") !== "true");
  const [isIntroFading, setIsIntroFading] = useState(false);

  const [displayedTutorialText, setDisplayedTutorialText] = useState("");

  const [completedTutorials, setCompletedTutorials] = useState(() => {
          const saved = localStorage.getItem("completedTutorials");
          return saved ? JSON.parse(saved) : [];
  });

  const [showMissionScene, setShowMissionScene] = useState(false);
  const [exercisePassed, setExercisePassed] = useState(false);
  const [exerciseAnswers, setExerciseAnswers] = useState({});

  const [missionInput, setMissionInput] = useState("");
  const [missionAnswers, setMissionAnswers] = useState({});
  const [missionPassed, setMissionPassed] = useState(false);
  const [progressLoaded, setProgressLoaded] = useState(false);

  const [terminalOutput, setTerminalOutput] = useState([
    "Mission systems online...",
    "Awaiting Mission Command transmission.",
  ]);

  const currentTask = taskContents[currentTaskIndex];
  const currentConcept = cppConcepts[currentTaskIndex];
  const currentTutorial = tutorialContents[currentTaskIndex];
  const tutorialPreviouslyCompleted = completedTutorials.includes(currentTaskIndex);
  const currentExercise = exerciseContents[currentTaskIndex];
  const currentMission = missionContents[currentTaskIndex];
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
    const alreadyCompleted = completedTutorials.includes(currentTaskIndex);
    
    if (!progressLoaded || alreadyCompleted) {
      return;
    }

    // Reset task-specific state when the selected task changes.
    // oxlint-disable-next-line react/set-state-in-effect
    setShowMissionScene(false);
    setExercisePassed(false);
    setExerciseAnswers({});
    setMissionInput("");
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

      setTerminalOutput((previous) => [
        ...previous,
        "> training module submitted",
        "[SUCCESS] Training simulation passed.",
        "[MISSION COMMAND] Proceed to the mission objective.",
      ]);
    } else {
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

    // Progression Tracking through storing on local so refresh and backing out does not remove history
    const newCompletedIndex = Math.max(
      completedTaskIndex,
      nextTask,
    );

    setCompletedTaskIndex(newCompletedIndex);

    localStorage.setItem(
      "completedTaskIndex",
      String(newCompletedIndex),
    );

    setCurrentTaskIndex(nextTask);
    saveCurrentProgress({
      currentTaskIndex: nextTask,
      completedTaskIndex: newCompletedIndex,
    });
    recordTaskAttempt(currentTaskIndex, {
      status: "completed",
      score: 1,
    });
  };

  if (showIntroScene) {
    return (
      <main className={`intro-scene-page ${
        isIntroFading ? "intro-scene-page--fade-out" : ""
      }`}
      onTransitionEnd={(event) => {
        if (
        event.target === event.currentTarget &&
          isIntroFading
        ) {
          localStorage.setItem("introSeen", "true");
          saveCurrentProgress({ introSeen: true });
          setShowIntroScene(false);
        }
      }}
      >
        <video 
          className="intro-video" 
          autoPlay 
          playsInline
          onEnded={() => setIsIntroFading(true)}
        >
          <source src={testVideo} type="video/mp4" />
        </video>
      </main>
    );
  }

  const handleMissionSubmit = () => {
    const answerParts = currentMission.codeParts.filter(
      (part) => part.type === "input" || part.type === "select"
    );

    const isCorrect =
      answerParts.length > 0 &&
      answerParts.every(
        (part) => missionAnswers[part.id]?.trim() === part.correctAnswer
      );
    
    // if (!currentMission) {
    //   return;
    // }
    // const isCorrect = missionInput.trim() === currentMission.correctAnswer;

    if (isCorrect) {
      setMissionPassed(true);

      // Mark the tutorial as completed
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
        answers: missionAnswers,
      });

      // const newCompletedIndex = Math.max(
      //   completedTaskIndex,
      //   currentTaskIndex + 1
      // );
      
      // setCompletedTaskIndex(newCompletedIndex);
      
      // localStorage.setItem(
      //   "completedTaskIndex",
      //   String(newCompletedIndex)
      // );

      setTerminalOutput((previous) => [
        ...previous,
        "> mission command executed",
        "[SUCCESS] Mission objective completed."
      ]);
    } else {
      recordTaskAttempt(currentTaskIndex, {
        status: "failed",
        score: 0,
        answers: missionAnswers,
      });
      setTerminalOutput((previous) => [
        ...previous,
        "> mission command executed",
        "[ERROR] Mission objective failed, try a HINT.",
      ]);
    }
  }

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

        <button
            type="button"
            onClick={handleCompleteTask}
            disabled={currentTaskIndex === TOTAL_TASKS - 1}
        >
          {currentTaskIndex === TOTAL_TASKS - 1
              ? "Final Task"
              : "Complete Task"}
        </button>

        <section className="puzzle-body">
          <div className="puzzle-left">
            <div className="input-panel">
              {/* when the tutorial module is complete, unlock the skip tutorial feature */}
              {!exercisePassed ? (                
                  <ExercisePanel
                      exercise={currentExercise}
                      answers={exerciseAnswers}
                      setAnswers={setExerciseAnswers}
                      onSubmit={handleExerciseSubmit}
                  />
              ) : !missionPassed ? (
                  <MissionPanel
                    mission={currentMission}
                    value={missionInput}
                    setValue={setMissionInput}
                    answers={missionAnswers}
                    setAnswers={setMissionAnswers}
                    onSubmit={handleMissionSubmit}
                    returnToTutorial={returnToTutorial}
                  />
              ) : (
                <div className="exercise-complete">
                  <div className="exercise-complete__title">
                    MISSION COMPLETE
                  </div>
                  <div className="exercise-complete__text">
                    Hull breach repaired successfully
                    Proceed to the next task.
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
                <img
                    className="mascot-image"
                    src={mascotRobot}
                    alt="Cute robot coding assistant"
                />
              </div>
            </div>
          </div>

          <div className="scene-panel">
            {tutorialPreviouslyCompleted && !showMissionScene && !exercisePassed && !missionPassed && (
              <button
                  type="button"
                  className="end-tutorial"
                  onClick={() => {
                    setDisplayedTutorialText(currentTutorial.text);

                    // Skip exercise and go directly to mission
                    setExercisePassed(true);
                    
                    // Show mission scene video
                    setShowMissionScene(true);

                    setTerminalOutput((previous) => [
                      ...previous,
                      "[INFO] Tutorial and training module skipped.",
                      "[MISSION COMMAND] Proceed to the mission objective."
                    ]);
                  }}
                >
                  SKIP TUTORIAL
                </button>
            )}

            <div className="scene-content">
              {showMissionScene ? (
                <video className="mission-video" autoPlay loop muted playsInline>
                  <source src={testVideo} type="video/mp4" />
                </video>
              ) : (
                <div className="transmission">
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
                  {tutorialDisplayText}

                </div>
              </div>
              )}
            </div>
          </div>
        </section>
      </main>
  );
}
