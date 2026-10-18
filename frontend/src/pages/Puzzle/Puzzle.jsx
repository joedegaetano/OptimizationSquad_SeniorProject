import "./Puzzle.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import mascotRobot from "../../assets/temp_AIgen_Mascot.png";
import pointGem from "../../assets/pointGem.gif";
import default_profile_icon_darkmode from "../../assets/default_profile_icon_darkmode.png";
import settings_gear_icon_darkmode from "../../assets/settings_gear_icon_darkmode.png";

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

function DiamondIcon() {
  return <img src={pointGem} alt="Point Gem" width="50" height="50" />;
}

function UserIcon() {
  return (
      <img
          src={default_profile_icon_darkmode}
          alt="Profile Icon"
          width="50"
          height="50"
      />
  );
}

function SettingsIcon() {
  return (
      <img
          src={settings_gear_icon_darkmode}
          alt="Settings Icon"
          width="50"
          height="50"
      />
  );
}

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
    text: `Lorem ipsum dolor sit amet, consectetur adipiscing elit.
Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.

Your objective is to inspect the damaged hull system and determine which conditional logic should be used to stop the oxygen loss.`,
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
        value: "int oxygenLevel = 18;\n\n",
      },
      {
        type: "select",
        id: "conditionKeyword",
        options: ["-- select --", "if", "while", "for", "switch"],
        correct: "if",
      },
      {
        type: "text",
        value: " (oxygenLevel ",
      },
      {
        type: "select",
        id: "comparisonOperator",
        options: ["-- select --", "<", ">", "==", "!="],
        correct: "<",
      },
      {
        type: "text",
        value: " 20) {\n    activateHullPatch();\n}",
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
          <div>
            <div className="exercise-panel__eyebrow">
              INTERACTIVE TRAINING MODULE
            </div>

            <div className="exercise-panel__instructions">
              {exercise.instructions}
            </div>
          </div>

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

export default function Puzzle() {
  const navigate = useNavigate();

  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [completedTaskIndex, setCompletedTaskIndex] = useState(0);

  const [displayedTutorialText, setDisplayedTutorialText] = useState("");
  const [tutorialComplete, setTutorialComplete] = useState(false);

  const [exerciseAnswers, setExerciseAnswers] = useState({});

  const [terminalOutput, setTerminalOutput] = useState([
    "Mission systems online...",
    "Awaiting Mission Command transmission.",
  ]);

  const currentTask = taskContents[currentTaskIndex];
  const currentConcept = cppConcepts[currentTaskIndex];
  const currentTutorial = tutorialContents[currentTaskIndex];
  const currentExercise = exerciseContents[currentTaskIndex];

  useEffect(() => {
    setDisplayedTutorialText("");
    setTutorialComplete(false);
    setExerciseAnswers({});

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
        setTutorialComplete(true);

        setTerminalOutput((previous) => [
          ...previous,
          "Mission Command transmission complete.",
          "Interactive training module unlocked.",
        ]);
      }
    }, 25);

    return () => window.clearInterval(interval);
  }, [
    currentTask.taskNumber,
    currentTask.title,
    currentTutorial.text,
  ]);

  const finishTutorialImmediately = () => {
    setDisplayedTutorialText(currentTutorial.text);
    setTutorialComplete(true);

    setTerminalOutput((previous) => [
      ...previous,
      "Mission Command transmission acknowledged.",
      "Interactive training module unlocked.",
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
      setTerminalOutput((previous) => [
        ...previous,
        "> training module submitted",
        "[SUCCESS] Training simulation passed.",
        "[MISSION COMMAND] Proceed to the mission objective.",
      ]);
    } else {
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

    setCompletedTaskIndex((previous) =>
        Math.max(previous, nextTask)
    );

    setCurrentTaskIndex(nextTask);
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

          <div className="puzzle-header__right">
            <div className="credits" aria-label="points">
              <DiamondIcon />
              <span className="credits__text">POINTS HERE</span>
            </div>

            <button
                className="icon-btn"
                aria-label="Open profile"
                type="button"
                onClick={() => navigate("/Profile")}
            >
              <UserIcon />
            </button>

            <button
                className="icon-btn"
                aria-label="Open settings"
                type="button"
            >
              <SettingsIcon />
            </button>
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
              {!tutorialComplete ? (
                  <div className="exercise-locked">
                    <div className="exercise-locked__icon">◇</div>

                    <div className="exercise-locked__title">
                      TRAINING MODULE LOCKED
                    </div>

                    <div className="exercise-locked__text">
                      Awaiting Mission Command transmission...
                    </div>
                  </div>
              ) : (
                  <ExercisePanel
                      exercise={currentExercise}
                      answers={exerciseAnswers}
                      setAnswers={setExerciseAnswers}
                      onSubmit={handleExerciseSubmit}
                  />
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
            {!tutorialComplete && (
                <button
                    type="button"
                    className="end-tutorial"
                    onClick={finishTutorialImmediately}
                >
                  10-4
                </button>
            )}

            <div className="scene-content">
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
                  {displayedTutorialText}

                  {!tutorialComplete && (
                      <span className="transmission__cursor">█</span>
                  )}
                </div>

                {tutorialComplete && (
                    <div className="transmission__status">
                      TRANSMISSION COMPLETE
                    </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
  );
}
