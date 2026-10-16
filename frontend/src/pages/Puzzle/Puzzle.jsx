import "./Puzzle.css";
import { useNavigate } from "react-router-dom";

import pointGem from "../../assets/pointGem.gif";
import default_profile_icon_darkmode from "../../assets/default_profile_icon_darkmode.png";
import settings_gear_icon_darkmode from "../../assets/settings_gear_icon_darkmode.png";

const ICON_SIZE = 30;
const GEM_SIZE = 24;

const TRACKER_LABELS = ["HULL", "REACTOR", "COMMS", "POWER", "NAV", "FUEL", "FUSES", "LIFTOFF"];
const TOTAL_TASKS = TRACKER_LABELS.length;

function DiamondIcon() {
  return (
    <img
      className="top-icon"
      src={pointGem}
      alt="Point Gem"
      width={GEM_SIZE}
      height={GEM_SIZE}
    />
  );
}

function UserIcon() {
  return (
    <img
      className="top-icon"
      src={default_profile_icon_darkmode}
      alt="Profile Icon"
      width={ICON_SIZE}
      height={ICON_SIZE}
    />
  );
}

function SettingsIcon() {
  return (
    <img
      className="top-icon"
      src={settings_gear_icon_darkmode}
      alt="Settings Icon"
      width={ICON_SIZE}
      height={ICON_SIZE}
    />
  );
}

function MissionStatusTracker({ currentIndex = 0, completedIndex = -1 }) {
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
              const isDone = i <= clampedCompleted;
              const isActive = i === clampedCurrent;

              return (
                <li key={label} className="tracker__step">
                  <div
                    className={[
                      "tracker__dot",
                      isDone ? "tracker__dot--done" : "tracker__dot--todo",
                      isActive ? "tracker__dot--active" : "",
                    ].join(" ")}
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

export default function Puzzle() {
  const navigate = useNavigate();
  const currentTaskIndex = 0;
  const completedTaskIndex = -1;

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

        <div className="puzzle-header__right">
          <div className="credits" aria-label="points here">
            <DiamondIcon />
            <span className="credits__text">POINTS HERE</span>
          </div>
          <button className="icon-btn" aria-label="Open profile" type="button">
            <UserIcon />
          </button>
          <button className="icon-btn" aria-label="Open settings" type="button">
            <SettingsIcon />
          </button>
        </div>
      </header>

      <MissionStatusTracker
        currentIndex={currentTaskIndex}
        completedIndex={completedTaskIndex}
      />

      <section className="puzzle-body" />
    </main>
  );
}
