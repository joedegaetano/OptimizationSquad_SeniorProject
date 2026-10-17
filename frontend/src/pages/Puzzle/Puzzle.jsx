import "./Puzzle.css";
import { useNavigate } from "react-router-dom";
import { useState } from 'react';

import pointGem from "../../assets/pointGem.gif";
import default_profile_icon_darkmode from "../../assets/default_profile_icon_darkmode.png";
import settings_gear_icon_darkmode from "../../assets/settings_gear_icon_darkmode.png";

const TRACKER_LABELS = ["HULL", "REACTOR", "COMMS", "POWER", "NAV", "FUEL", "FUSES", "LIFTOFF"];
const TOTAL_TASKS = TRACKER_LABELS.length;

function DiamondIcon() {
  return <img src={pointGem} alt="Point Gem" width="50" height="50" />;
}

function UserIcon() {
  return <img src={default_profile_icon_darkmode} alt="Profile Icon" width="50" height="50" />;
}

function SettingsIcon() {
  return <img src={settings_gear_icon_darkmode} alt="Settings Icon" width="50" height="50" />;
}


function MissionStatusTracker({ currentIndex = 0, completedIndex = 0, onTaskSelect }) {
  const clampedCurrent = Math.max(0, Math.min(TOTAL_TASKS - 1, currentIndex));
  const clampedCompleted = Math.max(-1, Math.min(TOTAL_TASKS - 1, completedIndex));
  const progressPct =
    clampedCompleted < 0 ? "0%" : `${(clampedCompleted / (TOTAL_TASKS - 1)) * 100}%`;

  return (
    <section className="trackerSection" aria-label="Mission Status Tracker">
      <div className="trackerSection__title">Mission Status Tracker</div>
      <div className="trackerSection__frame trackerSection__frame--oval">
        <nav className="tracker" aria-label="Task progress">
          <ol className="tracker__rail" style={{ "--progress": progressPct }}>
            {TRACKER_LABELS.map((label, i) => {
              // const isDone = i <= clampedCompleted;
              // const isActive = i === clampedCurrent;
              // const isUnlocked = i <= clampedCompleted + 1;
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
                    role="img"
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
  { taskNumber: 1, location: "FORWARD AIRLOCK VESTIBULE", title: "SEAL THE HULL BREACH", description:"Check if oxygen levels are falling and run a patch routine to stop it." },
  { taskNumber: 2, location: "REACTOR BAY", title: "PURGE THE MAIN REACTOR CORE", description: "Coolant must be drained continuously until the temperature levels drop below a safe threshold."},
  { taskNumber: 3, location: "SPINE OF THE SHIP", title: "ALIGN THE COMMUNICATIONS DISH", description: "Hardware realignment required, readings must display value 00000100 (4)"},
  { taskNumber: 4, location: "POWER CORRIDOR", title: "BYPASS THE SEVERED POWER GRID", description: "The primary power pathway is blocked. Manually reroute the flow to a temporary destination."},
  { taskNumber: 5, location: "THE COCKPIT", title: "RECALIBRATE THE NAVIGATION COMPUTER", description: "The navigation console needs structured corridinate data bundles passed into it cleanly."},
  { taskNumber: 6, location: "READ FUEL BAY", title: "REPAIR THE FUEL PRESSURIZATION PUMP", description: "The pump is jammed with a mixture of Martin dust and fuel, clean out the contaiminated data stream."},
  { taskNumber: 7, location: "OUTSIDE THE SHIP", title: "REPLACE THE EXTERNAL IGNITION FUSES", description: "Remove broken hardware units from a sequential bank of items and drop in replacements."},
  { taskNumber: 8, location: "THE COCKPIT", title: "IGNITE THE MAIN ENGINES FOR LIFTOFF", description: "Launch the repaired ship. Damaged engines or critical faults will throw errors to prevent failure."}
];

// const cppConcepts = [
//   { cppConcept: 1, title: "Conditionals ● if/else", description:"Check a condition, then choose which code path runs." },
//   { cppConcept: 2, title: "Iterations ● while loops", description: "Iterate action(s) until a condition is satisfied."},
//   { cppConcept: 3, title: "Bitwise Operations", description: "Bit handling to represent values and outcomes."},
//   { cppConcept: 4, title: "Pointers and References (& and *)", description: "Memory and variable assignment and reallocation."},
//   { cppConcept: 5, title: "Object-Oriented Programming", description: "Using Classes and Structs to handle variable usage."},
//   { cppConcept: 6, title: "File I/O ● std::stringstream", description: "Read data from file and modify data in a file."},
//   { cppConcept: 7, title: "Arrays ● std::vector", description: "Handle elements in arrays and vectors."},
//   { cppConcept: 8, title: "HANDLING ● try-catch blocks", description: "Error handling."}
// ];

export default function Puzzle() {
  const navigate = useNavigate();
  /* -1 = nothing completed, 0 = hull completed, 1 = reactor completed, etc.*/
  const [currentTaskIndex, setCurrentTaskIndex] = useState(0);
  const [completedTaskIndex, setCompletedTaskIndex] = useState(0);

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
          <div className="credits" aria-label="points here">
            <DiamondIcon />
            <span className="credits__text">POINTS HERE</span>
          </div>
          <button className="icon-btn" aria-label="Open profile" type="button" onClick={() => navigate("/Profile")}>
            <UserIcon />
          </button>
          <button className="icon-btn" aria-label="Open settings" type="button">
            <SettingsIcon />
          </button>
        </div>
      </header>

      <div className="task-row"> 
        <div className="task-card">
          <div className="task-card__subtitle">TASK {taskContents[currentTaskIndex].taskNumber} {" - "} {taskContents[currentTaskIndex].location}</div>
          <div className="task-card__title">{taskContents[currentTaskIndex].title}</div>
          <div className="task-card__description">{taskContents[currentTaskIndex].description}</div>        
        </div>

        <div className="concept-card">
          <div className="concept-card__subtitle">C++ CONCEPT</div>
          <div className="concept-card__title">Concept Title</div>
          <div className="concept-card__description">Concept Description</div>
        </div>
      </div>

        <button
          onClick={() => {
            const nextTask = currentTaskIndex + 1;

            setCompletedTaskIndex(nextTask);

            if (nextTask < TOTAL_TASKS) {
              setCurrentTaskIndex(nextTask);
            }
          }}>
            Complete Task
        </button>

      <section className="puzzle-body">
        <div className="puzzle-left">

          <div className="input-panel">
            <button className="run-btn">Run</button>
            <textarea
              className="code-input"
              placeholder="Write your C++ code here..."
            />
          </div>
          
          <div className="bottom-row">

            <div className="output-panel">
              &gt;
            </div>
          
            <div className="mascot-panel">
              mascot area
            </div>
          </div>
        </div>
        
        <div className="scene-panel">
          <div className="end-tutorial">
            10-4
          </div>

          <div className="scene-content">
            scene area
          </div>
        </div>

      </section>
    </main>
  );
}
