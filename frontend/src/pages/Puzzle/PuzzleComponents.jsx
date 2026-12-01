import Editor from "@monaco-editor/react";
import * as monaco from "monaco-editor";


// Displays the players progress throughout the eight tasks (completed, current, and locked tasks)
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

// Total # of missions in the game
const TOTAL_TASKS = TRACKER_LABELS.length;

// MissionStatusTracker displays the current mission and completion status
export function MissionStatusTracker({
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

/* Displays the interactive exercise for the tutorial
   Handles answer selection, answer submission and optional exercise skipping*/
export function ExercisePanel({
  exercise,
  answers,
  setAnswers,
  onSubmit,
  showSkipTutorial,
  onSkipTutorial,
}) {
  if (!exercise) {
    return (
      <div className="exercise-locked">
        <div className="exercise-locked__icon">◇</div>
        <div className="exercise-locked__title">
          TRAINING MODULE UNAVAILABLE
        </div>
        <div className="exercise-locked__text">
          Exercise content for this mission has not been added yet.
        </div>
      </div>
    );
  }

  return (
    <div className="exercise-panel">
      <div className="exercise-panel__header">
        <div className="exercise-panel__eyebrow">
          INTERACTIVE TRAINING MODULE
        </div>

        <div className="exercise-panel__instructions">
          {exercise.instructions}
        </div>

        <div className="exercise-panel__buttons">
          <button
            type="button"
            className="exercise-submit"
            onClick={onSubmit}
          >
            SUBMIT
          </button>

          {showSkipTutorial && (
            <button
              type="button"
              className="end-tutorial"
              onClick={onSkipTutorial}
            >
              SKIP TUTORIAL
            </button>
          )}
        </div>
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

/* Displays the mission objective and the C++ code editor
   Uses Monaco Editor to allow players to write and execute their mission code */
export function MissionPanel({
  mission,
  value,
  setValue,
  onSubmit,
  returnToTutorial,
  hintsAvailable,
  hintsShown,
  onRevealHint,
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
            onClick={onRevealHint}
            disabled={hintsShown >= hintsAvailable}
          >
            HINT ({hintsShown}/{hintsAvailable})
          </button>

          <button
            type="button"
            className="exercise-submit"
            onClick={returnToTutorial}
          >
            VIEW REPAIR GUIDE
          </button>
        </div>
      </div>

      <div className="mission-input">
        <Editor
          height="100%"
          language="cpp"
          theme="vs-dark"
          value={value}
          onChange={(nextValue) => setValue(nextValue ?? "")}
          onMount={(editor) => {
            editor.updateOptions({
              fontFamily: getComputedStyle(
                editor.getContainerDomNode()
              ).fontFamily,
            });

            const remeasure = () => monaco.editor.remeasureFonts();

            document.fonts.ready.then(remeasure);
            document.fonts.addEventListener("loadingdone", remeasure);

            editor.onDidDispose(() =>
              document.fonts.removeEventListener("loadingdone", remeasure)
            );
          }}
          options={{
            minimap: { enabled: false },
            contextmenu: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>
    </div>
  );
}

/* Displays the tutorial lesson content for the selected task */
export function TutorialBody({ text }) {
  const lines = text.split("\n");

  return lines.map((line, index) => {
    const trimmedLine = line.trim();
    const isCodeLine =
      /^(if \(.*\)|else \{|}|\/\/|oxygenLevel (?:=|\+=))/.test(trimmedLine);

    return (
      <span
        key={`${index}-${line}`}
        className={isCodeLine ? "transmission__code-line" : undefined}
      >
        {line}
        {index < lines.length - 1 ? "\n" : ""}
      </span>
    );
  });
}
