import "./Puzzle.css";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import Editor, { loader } from "@monaco-editor/react";
import * as monaco from "monaco-editor";

import mascotRobot from "../../assets/mascot_default_animation.gif";
import introVideo from "../../assets/Scenes_Audio/IntroScene.mp4"

import task1DefaultVideo from "../../assets/Scenes_Audio/Task1-Default-Audio.mp4"
import task1SuccessVideo from "../../assets/Scenes_Audio/Task1-Success-Audio.mp4"
import task1FailVideo from "../../assets/Scenes_Audio/Task1-Fail-Audio.mp4"
import task1BackgroundMusic from "../../assets/Scenes_Audio/Task1-Background-Audio.mp4"

import task2DefaultVideo from "../../assets/Scenes_Audio/Task2-Default-Audio.mp4"
import task2SuccessVideo from "../../assets/Scenes_Audio/Task2-Success-Audio.mp4"
import task2FailVideo from "../../assets/Scenes_Audio/Task2-Fail-Audio.mp4"
// import task2BackgroundMusic from "../../assets/Scenes_Audio/Task2-Background-Audio.mp4"

import task3DefaultVideo from "../../assets/Scenes_Audio/Task3-Default-Audio.mp4"
import task3SuccessVideo from "../../assets/Scenes_Audio/Task3-Success-Audio.mp4"
import task3FailVideo from "../../assets/Scenes_Audio/Task3-Fail-Audio.mp4"
// import task3BackgroundMusic from "../../assets/Scenes_Audio/Task3-Background-Audio.mp4"

import task4DefaultVideo from "../../assets/Scenes_Audio/Task4-Default-Audio.mp4"
import task4SuccessVideo from "../../assets/Scenes_Audio/Task4-Success-Audio.mp4"
import task4FailVideo from "../../assets/Scenes_Audio/Task4-Fail-Audio.mp4"
// import task4BackgroundMusic from "../../assets/Scenes_Audio/Task4-Background-Audio.mp4"

import task5DefaultVideo from "../../assets/Scenes_Audio/Task5-Default-Audio.mp4"
import task5SuccessVideo from "../../assets/Scenes_Audio/Task5-Success-Audio.mp4"
import task5FailVideo from "../../assets/Scenes_Audio/Task5-Fail-Audio.mp4"
// import task5BackgroundMusic from "../../assets/Scenes_Audio/Task5-Background-Audio.mp4"

import task6DefaultVideo from "../../assets/Scenes_Audio/Task6-Default-Audio.mp4"
import task6SuccessVideo from "../../assets/Scenes_Audio/Task6-Success-Audio.mp4"
import task6FailVideo from "../../assets/Scenes_Audio/Task6-Fail-Audio.mp4"
// import task6BackgroundMusic from "../../assets/Scenes_Audio/Task6-Background-Audio.mp4"

import task7DefaultVideo from "../../assets/Scenes_Audio/Task7-Default-Audio.mp4"
import task7SuccessVideo from "../../assets/Scenes_Audio/Task7-Success-Audio.mp4"
import task7FailVideo from "../../assets/Scenes_Audio/Task7-Fail-Audio.mp4"
// import task7BackgroundMusic from "../../assets/Scenes_Audio/Task7-Background-Audio.mp4"

import task8DefaultVideo from "../../assets/Scenes_Audio/Task8-Default-Audio.mp4"
import task8SuccessVideo from "../../assets/Scenes_Audio/Task8-Success-Audio.mp4"
import task8FailVideo from "../../assets/Scenes_Audio/Task8-Fail-Audio.mp4"
// import task8BackgroundMusic from "../../assets/Scenes_Audio/Task8-Background-Audio.mp4"


import TopRightControls from "../../components/TopRightControls.jsx";
import { useProgress } from "../../context/ProgressContext.js";

loader.config({ monaco });

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:4000";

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

const missionVideoMap = [
  {
    default: task1DefaultVideo,
    success: task1SuccessVideo,
    failure: task1FailVideo,
  },
  {
    default: task2DefaultVideo,
    success: task2SuccessVideo,
    failure: task2FailVideo,
  },
  {
    default: task3DefaultVideo,
    success: task3SuccessVideo,
    failure: task3FailVideo,
  },
  {
    default: task4DefaultVideo,
    success: task4SuccessVideo,
    failure: task4FailVideo,
  },
  {
    default: task5DefaultVideo,
    success: task5SuccessVideo,
    failure: task5FailVideo,
  },
  {
    default: task6DefaultVideo,
    success: task6SuccessVideo,
    failure: task6FailVideo,
  },
  {
    default: task7DefaultVideo,
    success: task7SuccessVideo,
    failure: task7FailVideo,
  },
  {
    default: task8DefaultVideo,
    success: task8SuccessVideo,
    failure: task8FailVideo,
  },
]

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
    text: `MISSION BRIEFING

The hull is losing oxygen. Your first job is to make the program choose the correct response.

In C++, an if statement asks a true-or-false question. If the condition is true, the code inside the if block runs. Otherwise, the else block runs.

Example:
if (condition) {
    // emergency response
} else {
    // normal response
}

For this repair:
1. oxygenLevel stores the current oxygen reading.
2. 50 is the minimum safe oxygen level.
3. If oxygenLevel is below 50, the hull patch must activate.
4. If oxygenLevel is 50 or higher, the hull is stable.

The comparison operator must describe the decision:
<   means less than
>=  means greater than or equal to
==  means exactly equal to

REPAIR COMMANDS

The welding function must add oxygen to the existing reading. In C++, use:
1. = assigns a value. This sets the reading to a specific value:
oxygenLevel = 30;

2. += adds to the current value. This changes 30 to 55:
oxygenLevel += 25;

3. == compares two values. It asks whether they are equal; it does not change the variable.

The mission uses += because the hull needs 25 oxygen points added to its current level. Do not replace the current reading with a new value.

INTERACTIVE PRACTICE

Complete both missing operators in the code panel. Before you submit, consider:
1. Which variable contains the oxygen reading?
2. What value is the safe-oxygen threshold?
3. Which operator means "below"?
4. Which operator adds 25 to the current oxygenLevel instead of replacing it?

Choose the comparison operator and the repair operator. Do not change the variable, number, or messages. The correct choices make the first branch run when oxygen is too low and increase the current oxygenLevel by 25.`,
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
    text: `Object-oriented programming (OOP) organizes code into objects that combine data and behavior. In C++, classes and structs define how objects are created.

    A CLASS groups variables (data) and functions (behaviors) into one blueprint. Class members are private by default.

    ● class Spaceship defines the blueprint.

    ● public allows code outside the class to access its members.

    ● rocket is an object created from the class.

    --------------------------
    
    A STRUCT groups related information together, such as a planet's details. Struct members are public by default. 

    ● struct Planet defines a group of related data.

    ● mars is an object containing one planets information.
        
    *************************

    POP QUIZ: Which keyword makes members public by default in C++?`,
  },
  {
    transmissionId: "MC-006",
    sender: "MISSION COMMAND",
    title: "FUEL SYSTEM PROCEDURE",
    text: `In C++, File I/O lets your program read data from files and write data to them. The std::stringstream tool lets you treat a string like a stream, making it easy to extract or format data.

    --------------------------
    
    ● ofstream writes data to a file.

    ● ifstream reads data from a file.

    ● stringstream stores text in a stream.

    ● >> extracts values from the stream.
    
    *************************

    POP QUIZ: From the code above, what value is stored in ENERGY?`,
  },
  {
    transmissionId: "MC-007",
    sender: "MISSION COMMAND",
    title: "FUSE REPLACEMENT PROCEDURE",
    text: `In C++, arrays and vectors store multiple values under one variable name. They help organize informatiion such as planets, fuel supplies or spaceship crew members.
    
    An ARRAY stores a fixed number of elements of elements of the same type.

    ● planets[3] creates an areray with 3 elements
    
    ● indexes start at 0, not at 1

    ● The arrays size is fixed

    --------------------------

    A VECTOR stores multiple values but can grow or shrink as needed. Make sure to include <vector>.
    
    ● vector<string> creates a vector of strings.

    ● push_back() adds a new element.

    ● size() returns the number of elements.
    
    *************************

    POP QUIZ: In the vector section above, how many planets are now stored in the vector?`,
  },
  {
    transmissionId: "MC-008",
    sender: "MISSION COMMAND",
    title: "LIFTOFF PROCEDURE",
    text: `In C++, try-catch blocks help your program handle exceptions (errors that occur during execution) instead of letting an unhandled exception terminate the program.
    
    --------------------------

    TRY will attempt the mission or code. It runs code that may cause an exception.

    THROW will signal an exception.

    CATCH will handle the emergency, or failure. It handles a matching exception.
    
    *************************

    POP QUIZ: Your spaceship throws an exception when oxygen drops below 20. If oxygen is 10, which block handles the exception (TRY, CATCH, NEITHER)?`,
  },
];

const exerciseContents = [
  {
    instructions:
        "PRACTICE: Choose two operators: one must test whether oxygenLevel is below 50, and the other must add 25 to the existing oxygenLevel. Consider what each operator does, change only the missing operators, then select SUBMIT.",
    codeParts: [
      {
        type: "text",
        value: "int oxygenLevel = 30;\n\n",
      },
      {
        type: "text",
        value: "if (oxygenLevel ",
      },
      {
        type: "select",
        id: "conditionKeyword",
        options: ["-- select --", "<", ">=", "=="],
        correct: "<",
      },
      {
        type: "text",
        value: "50) {\n\toxygenLevel ",
      },
      {
        type: "select",
        id: "repairOperator",
        options: ["-- select --", "=", "+=", "=="],
        correct: "+=",
      },
      {
        type: "text",
        value: " 25;\n\tcout << \"Hull Patch Activated!\";\n} else {\n\tcout << \"Oxygen Level Stable.\";\n}",
      },
    ],
  },
  null,
  null,
  null,
  {
    instructions:
        "null",
    codeParts: [
      {
        type: "text",
        value: "//CLASSES\nclass Spaceship {\npublic:\n        int fuel = 100;\n        void launch() {\n             cout << \"Ready for takeoff!\";\n        }\n};\nSpaceship rocket;\nrocket.launch();\n\n//STRUCTS\nstruct Planet {\n        string name;\n        int moons;\n};\nPlanet mars;\nmars.name = \"Mars\";\nmars.moons = 2;\n\n",
      },
      {
        type: "select",
        id: "conditionKeyword",
        options: ["-- select --", "struct", "class", "private"],
        correct: "struct",
      },
    ],
  },
{
    instructions:
        "null",
    codeParts: [
      {
        type: "text",
        value: "stringstream signal(\"10 30\");\nint shields, energy;\nsignal >> shields >> energy;\n\n",
      },
      {
        type: "select",
        id: "tutorial6",
        options: ["-- select --", "10", "30", "NOTHING"],
        correct: "30",
      },
    ], 
  },
  {
    instructions:
        "null",
    codeParts: [
      {
        type: "text",
        value: "//ARRAYS\nstring planets[3] = {\"Mars\", \"Earth\", \"Venus\"};\ncout << planets[0];\ncout << planets[1];\n\n//VECTORS\n#include <vector>\nusing namespace std;\nvector<string> planets = {\"Mars\", \"Earth\"};\nplanets.push_back(\"Venus\");\n\ncout << planets.size();\n\n",
      },
      {
        type: "select",
        id: "tutorial7",
        options: ["-- select --", "3", "1", "2"],
        correct: "3",
      },
    ], 
  },
  {
    instructions:
        "null",
    codeParts: [
      {
        type: "text",
        value: "#include <iostream>\n#include <stdexcept>\nusing namespace std;\n\nint fuel = -10;\ntry {\n     if (fuel < 0) {\n\tthrow runtime_error(\"Invalid fuel level!\");\n     }\n     cout << \"Reactor activated!\";\n}\ncatch (const exception& e) {\n       cout << e.what();\n}\n\n",
      },
      {
        type: "select",
        id: "tutorial8",
        options: ["-- select --", "TRY", "CATCH", "NEITHER"],
        correct: "CATCH",
      },
    ], 
  },
];

const missionContents = [
  {
    instructions:
      "MISSION OBJECTIVE: Replace the comment in the welding function with the one C++ statement that restores 25 oxygen points. Use += to add to the existing oxygenLevel value; do not use = to replace it. Run the program with EXECUTE. REMEMBER: = replaces a value, += adds to the current value, and == only compares values.",
    placeholder: "Replace the comment with the C++ statement...",
    correctAnswer: "55",

    codeParts: [
      {
        type: "text",
        value: "#include <iostream>\nusing namespace std;\n\nint oxygenLevel = 30;\nbool isBreached = true;\n\n// COMPLETE THE WELDING FUNCTION\nvoid weldMore() {\n\t// Replace this comment with the repair statement.\n}\n\nint main() {\n\tweldMore();\n\tcout << oxygenLevel;\n}\n",
      },
    ],
  },
  null,
  null,
  null,
  {
    instructions:
      "MISSION OBJECTIVE: Restore the corrupted navigation coordinates. Read the fresh X, Y, and Z values, then create a new Coordinate object and assign it to currentPosition. Execute the program to verify the restored coordinates.",
      correctAnswer: "Telemetry restored!\nX: 100\nY: 200\nZ: 300",

    codeParts: [
      {
        type: "text",
        // language=TEXT
        value: "#include <iostream>\nusing namespace std;\n\nstruct Coordinate {\n        float x;\n        float y;\n        float z;\n};\nint main() {\n    // CORRUPTED TELEMETRY\n    Coordinate currentPosition = {-9999.0f, -9999.0f, -9999.0f};\n    float freshX = 100.0f;\n    float freshY = 200.0f;\n    float freshZ = 300.0f;\n\n    // (1) CREATE A FRESH COORDINATE OBJECT USING VARIABLE NAMED freshPosition\n    ",
      },
      {
        type: "input",
        id: "task5_line1",
        correctAnswer: "Coordinate freshPosition = {freshX, freshY, freshZ};",
      },
      {
        type: "text",
        value: "\n    // (2) ASSIGN freshPosition TO currentPosition\n    ",
      },
      {
        type: "input",
        id: "task5_line2",
        correctAnswer: "currentPosition = freshPosition;",
      },     
      {
        type: "text",
        value: "\n    cout << \"Telemetry restored!\" << endl;\n    cout << \"X: \" << currentPosition.x << endl;\n    cout << \"Y: \" << currentPosition.y << endl;\n    cout << \"Z: \" << currentPosition.z << endl;\n\n    return 0;\n}",
      },
    ],
  },
  {
    instructions:
      "MISSION OBJECTIVE: The fuel data stream is contaminated with invalid dust entries. Use stringstream to filter out the contaminated data and rebuild a clean stream containing only fuel entries separated by spaces.",
    correctAnswer: "Clean fuel stream: fuel fuel fuel fuel",

    codeParts: [
      {
        type: "text",
        value: "#include <iostream>\n#include <sstream>\n#include <string>\nusing namespace std;\n\nint main() {\n     // CORRUPTED TELEMETRY\n     string rawData = \"fuel dust fuel dust fuel fuel dust\";\n\n     stringstream input(rawData);\n     string item;\n     string cleanData = \"\";\n     // (1) READ EACH ITEM FROM INPUT\n     while (",
      },
      {
        type: "input",
        id: "task6_line1",
        correctAnswer: "input >> item",
      },
      {
        type: "text",
        value: ") {\n           // (2) KEEP ONLY ITEMS EQUAL TO 'fuel'\n           if (",
      },
      {
        type: "input",
        id: "task6_line2",
        correctAnswer: "item == \"fuel\"",
      },
      {
        type: "text",
        value: ") {\n              // (3) ADD A SPACE BETWEEN fuel ENTRIES\n              if (!cleanData.empty() ) {\n                 ",
      },
      {
        type: "input",
        id: "task6_line3",
        correctAnswer: "cleanData += \" \";",
      },
      {
        type: "text",
        value: "\n              }\n              // (4) APPEND fuel TO cleanData\n              ",
      },
      {
        type: "input",
        id: "task6_line4",
        correctAnswer: "cleanData += item;",
      },
      {
        type: "text",
        value: "\n              }\n     }\n     cout << \"Clean fuel stream: \" << cleanData << endl;\n     return 0;\n}",
      },
    ],
  },
  {
    instructions:
      "MISSION OBJECTIVE: Several fuses in the ship's power system have blown and need replacing. Use a vector to replace the damaged fuses at the specified indexes and restore the power system.",
      correctAnswer: "Fuse0:OK\nFuse1:OK\nFuse2:OK\nFuse3:OK\nFuse4:OK",

    codeParts: [
      {
        type: "text",
        value: "#include <iostream>\n#include <vector>\nusing namespace std;\n\nstruct Fuse {\n     bool isBlown;\n};\n\nint main(){\n    vector<Fuse> fuses = { {false}, {true}, {true}, {false}, {true} };\n\n    // (1) REPLACE THE BLOWN FUSE AT INDEX 1 WITH A NEW Fuse WHERE isBlown = false\n    ",
      },
      {
        type: "input",
        id: "task7_line1",
        placeholder: "input for line 1 here",
        correctAnswer: "fuses[1] = Fuse{false};",
      },
      {
        type: "text",
        value: "\n    // (2) REPLACE THE BLOWN FUSE AT INDEX 2\n    "
      },
      {
        type: "input",
        id: "task7_line2",
        placeholder: "input for line 2 here",
        correctAnswer: "fuses[2] = Fuse{false};",
      },
      {
        type: "text",
        value: "\n    // (3) REPLACE THE BLOWN FUSE AT INDEX 4\n    "
      },
      {
        type: "input",
        id: "task7_line3",
        placeholder: "input for line 3 here",
        correctAnswer: "fuses[4] = Fuse{false};",
      },
      {
        type: "text", 
        value: "\n    // CHECK EVERY FUSE\n    for (int i = 0; i < static_cast<int>(fuses.size()); i++) {\n        cout << \"Fuse\" << i << \":\"\n              << (fuses[i].isBlown ? \"BLOWN\" : \"OK\") << endl;\n    }\n    return 0;\n}"
      },
    ],
  },
  {
    instructions:
      "MISSION OBJECTIVE: The engine ignition sequence has encountered a critical system failure that could jeopardize the ship. Complete the try-catch structure to detect the error, safely shut down the engine, and keep the control system online.",
    correctAnswer: "Starting engine ignition...\nERROR: Engine system failure!\nEngine safely shut down.\nControl system remains online.",

    codeParts: [
      {
        type: "text",
        value: "#include <iostream>\n#include <stdexcept>\nusing namespace std;\n\nint main(){\n    bool systemFailure = true;\n    // (1) WRAP THE ENTIRE IGNITION SEQUENCE IN try\n    ",
      },
      {
        type: "input",
        id: "task8_line1",
        placeholder: "input for line 1 here",
        correctAnswer: "try",
      },
      {
        type: "text",
        value: "{\n        cout << \"Starting engine ignition...\" << endl;\n\n        if (systemFailure) {\n           // (2) WRITE A THROW STATEMENT THAT OUTPUTS \"Engine system failure!\"\n\n           "
      },
      {
        type: "input",
        id: "task8_line2",
        placeholder: "input for line 2 here",
        correctAnswer: "throw runtime_error(\"Engine system failure!\");",
      },
      {
        type: "text",
        value: "}\n           cout << \"Engine started successfully!\" << endl;\n    }\n    // (3) WRITE A CATCH STATEMENT FOR THE runtime_error AND ASSIGN IT VARIABLE e\n    "
      },
      {
        type: "input",
        id: "task8_line3",
        placeholder: "input for line 3 here",
        correctAnswer: "catch (const runtime_error& e)",
      },
      {
        type: "text", 
        value: "{\n           cout << \"ERROR: \" << e.what() << endl;\n           cout << \"Engine safely shut down.\" << endl;\n    }\n\n    cout << \"Control system remains online.\" << endl;\n\n    return 0;\n}"
      },
    ],
  },
];

function getStarterCode(mission) {
  return (
    mission?.codeParts
      ?.filter((part) => part.type === "text")
      .map((part) => part.value)
      .join("") ?? ""
  );
}

function ExercisePanel({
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

          {/* EDIT HERE*/}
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

function MissionPanel({
  mission,
  value,
  setValue,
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
          options={{
            minimap: { enabled: false },
            contextmenu: false,
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>
      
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

function TutorialBody({ text }) {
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

export default function Puzzle() {
  const navigate = useNavigate();
  const { getAccessTokenSilently, isAuthenticated } = useAuth0();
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
  const [videoState, setVideoState] = useState("default");
  const [exercisePassed, setExercisePassed] = useState(false);
  const [exerciseAnswers, setExerciseAnswers] = useState({});

  const [missionInput, setMissionInput] = useState("");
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
  const currentMissionVideo = missionVideoMap[currentTaskIndex]?.[videoState] ?? introVideo;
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
    //setMissionInput("");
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
      setVideoState("default");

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
          <source src={introVideo} type="video/mp4" />
        </video>
      </main>
    );
  }

  const handleMissionSubmit = async () => {
    if (!currentMission) {
      return;
    }

    setTerminalOutput((previous) => [...previous, "> compiling and running..."]);

    let result;
    try {
      const response = await fetch(`${API_URL}/api/run`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${await getAccessTokenSilently()}`,
        },
        body: JSON.stringify({ source: missionInput }),
      });
      result = await response.json();
      if (!response.ok) {
        setTerminalOutput((previous) => [
          ...previous,
          `[ERROR] Could not run code: ${result.message || "Code execution failed"}`,
        ]);
        return;
      }
    } catch (error) {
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
      ...(result.errorCode ? [`[${result.errorCode}] exit code ${result.exitCode}`] : []),
    ]);

    const isCorrect = result.success && output === currentMission.correctAnswer;

    if (isCorrect) {
      setMissionPassed(true);
      setVideoState("success");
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
        answers: { source: missionInput },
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
      setVideoState("failure");
      recordTaskAttempt(currentTaskIndex, {
        status: "failed",
        score: 0,
        answers: { source: missionInput },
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
                      showSkipTutorial={tutorialPreviouslyCompleted && !showMissionScene && !exercisePassed && !missionPassed}
                      onSkipTutorial={() => {
                        setDisplayedTutorialText(currentTutorial.text);
                        setExercisePassed(true);
                        setShowMissionScene(true);
                        setVideoState("default");

                        setTerminalOutput((previous) => [
                          ...previous,
                          "[INFO} Tutorial and training module skipped.",
                          "[MISSION COMMAND] Proceed to the mission objective."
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
            {/* {tutorialPreviouslyCompleted && !showMissionScene && !exercisePassed && !missionPassed && (
              <button
                  type="button"
                  className="end-tutorial"
                  onClick={() => {
                    setDisplayedTutorialText(currentTutorial.text);

                    // Skip exercise and go directly to mission
                    setExercisePassed(true);
                    
                    // Show mission scene video
                    setShowMissionScene(true);
                    setVideoState("default");

                    setTerminalOutput((previous) => [
                      ...previous,
                      "[INFO] Tutorial and training module skipped.",
                      "[MISSION COMMAND] Proceed to the mission objective."
                    ]);
                  }}
                >
                  SKIP TUTORIAL
                </button>
            )} */}

            <div className="scene-content">
              {showMissionScene ? (
                <>
                <video
                  key={`${currentTaskIndex}-${videoState}`}
                  className='mission-video'
                  autoPlay
                  loop
                  playsInline
                >
                  <source src={currentMissionVideo} type="video/mp4" />
                </video>

                <audio autoPlay loop>
                  <source src={task1BackgroundMusic} type="audio/mp4" />
                </audio>
                </>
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
                  <TutorialBody text={tutorialDisplayText} />

                </div>
              </div>
              )}
            </div>
          </div>
        </section>
      </main>
  );
}
