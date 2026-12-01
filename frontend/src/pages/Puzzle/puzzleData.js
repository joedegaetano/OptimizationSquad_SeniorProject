import task3TutorialImage from "../../assets/binary_to_decimal_chart.jpg";


/* Stores the general content for each of the eight tasks.
   Includes mission titles, descriptions, objectives and other information
   Used in the Puzzle page. */
export const taskContents = [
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

/* Stores the C++ programming concepts introducted in each task
   These explain the programming skills players will learn in the task. */
export const cppConcepts = [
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

/* Stores the tutorial lesson content for each task.
   Includes explainations, examples, links to other resources
   And any images displayed during the tutorial sections. */
export const tutorialContents = [
  {
    transmissionId: "MC-001",
    sender: "MISSION COMMAND",
    title: "HULL BREACH RESPONSE",
    resourceLabel: "Learn More About Conditionals in C++",
    resourceUrl: "https://youtu.be/sd4wh8rVEV8?si=Stg82CFQAlGZoR8_",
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
    resourceLabel: "Learn More About Iterations in C++",
    resourceUrl: "https://youtu.be/Qk9A5izUERQ?si=CW7NME5YudnoWdiC",
    text: `A while loop repeats a block of code as long as a condition is true. When the condition becomes false, the loop stops.

    --------------------------
    
    Take a look at the code to the left and follow along:

    countdown is 3
    it prints the number "3" with a newline
    countdown = countdown - 1
    countdown is now 2 and the loop starts over    
    
    *************************`,
  },
  {
    transmissionId: "MC-003",
    sender: "MISSION COMMAND",
    title: "COMMUNICATIONS PROCEDURE",
    resourceLabel: "Learn More About Bitwise Operations in C++",
    resourceUrl: "https://youtu.be/HoM-XrLGz-I?si=ejWV63J_gylJ0omj",
    text: `Bit wise operations allow C++ programs to manipulate individual bits (binary digits: 0 and 1) in numbers. Each bit represents part of a number's binary form.

    & [AND] - gives 1 if both bits are 1. EXAMPLE: 0110 & 0011 ➤ 0010
    | [OR]  - gives 1 if either bit is 1. EXAMPLE: 0110 | 0011 ➤ 0111
    ^ [XOR] - gives 1 if the bits differ. EXAMPLE: 0110 ^ 0011 ➤ 0101
    ~ [NOT] - flips every bit             EXAMPLE: 0101 ➤ 1010
    << [LEFT SWITCH]  - shifts bits to the left.  EXAMPLE: 0110 ➤ 1100
    >> [RIGHT SWITCH] - shifts bits to the right. EXAMPLE: 0110 ➤ 0011 

    --------------------------
    
    ⓘ Take a look at the chart below that represents the last 4 digits of an 8-bit binary number, use this chart to assist you:`,
    image: task3TutorialImage,
  },
  {
    transmissionId: "MC-004",
    sender: "MISSION COMMAND",
    title: "POWER GRID PROCEDURE",
    resourceLabel: "Learn More About Pointers and References in C++",
    resourceUrl: "https://youtu.be/KtlLUanV__I?si=ZSCFIxJ_iLmRqLId",
    text: `In C++, pointers and references let you access and work with existing variables in different ways.

    POINTERS
    A pointer stores the memory address of another variable. See the code to the left. 
    &fuel    ➜ gets the memory address of fuel
    int* ptr ➜ declares a pointer
    *ptr     ➜ accesses the value stored at that address

    ⓘ think of a pointer as a spaceship navigation system storing the coordinates of a fuel tank

    --------------------------
    
    REFERENCES
    A reference is another name for an existing variable. 
    int& ref = oxygen ➜ creates a reference to oxygen
    changing ref also changes oxygen

    ⓘ think of a reference as a second control panel connected to the same oxygen tank.`,
  },
  {
    transmissionId: "MC-005",
    sender: "MISSION COMMAND",
    title: "NAVIGATION PROCEDURE",
    resourceLabel: "Learn More About Object-Oriented Programming in C++",
    resourceUrl: "https://youtu.be/Hp19IwnBWko?si=NnMOXXp2-pZ7clNf",
    text: `Object-oriented programming (OOP) organizes code into objects that combine data and behavior. In C++, classes and structs define how objects are created.

    A CLASS groups variables (data) and functions (behaviors) into one blueprint. Class members are private by default.

    ● class Spaceship defines the blueprint.

    ● public allows code outside the class to access its members.

    ● rocket is an object created from the class.

    --------------------------
    
    A STRUCT groups related information together, such as a planet's details. Struct members are public by default. 

    ● struct Planet defines a group of related data.

    ● mars is an object containing one planets information.
        
    *************************`,
  },
  {
    transmissionId: "MC-006",
    sender: "MISSION COMMAND",
    title: "FUEL SYSTEM PROCEDURE",
    resourceLabel: "Learn More About File I/O in C++",
    resourceUrl: "https://youtu.be/xvs0RFnl6uc?si=gK2qWjFX480yk2CM",
    text: `In C++, File I/O lets your program read data from files and write data to them. The std::stringstream tool lets you treat a string like a stream, making it easy to extract or format data.

    --------------------------
    
    ● ofstream writes data to a file.

    ● ifstream reads data from a file.

    ● stringstream stores text in a stream.

    ● >> extracts values from the stream.
    
    *************************`,
  },
  {
    transmissionId: "MC-007",
    sender: "MISSION COMMAND",
    title: "FUSE REPLACEMENT PROCEDURE",
    resourceLabel: "Learn More About Arrays and Vectors in C++",
    resourceUrl: "https://youtu.be/gxN4kDDT6To?si=PXn6W614_CtUaoyM",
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
    
    *************************`,
  },
  {
    transmissionId: "MC-008",
    sender: "MISSION COMMAND",
    title: "LIFTOFF PROCEDURE",
    resourceLabel: "Learn More About Error Handling in C++",
    resourceUrl: "https://youtu.be/QVSHnD2vmTQ?si=koheF3xRRIGQnfk3",
    text: `In C++, try-catch blocks help your program handle exceptions (errors that occur during execution) instead of letting an unhandled exception terminate the program.
    
    --------------------------

    TRY will attempt the mission or code. It runs code that may cause an exception.

    THROW will signal an exception.

    CATCH will handle the emergency, or failure. It handles a matching exception.
    
    *************************`,
  },
];

/* Stores the interactive exercise questions for each mission. 
   Includes answer choices, correct answers, hints and feedback. */
export const exerciseContents = [
  {
    instructions:
      "PRACTICE: Choose two operators: one must test whether oxygenLevel is below 50, and the other must add 25 to the existing oxygenLevel. Consider what each operator does, change only the missing operators, then select SUBMIT.",
    codeParts: [
      { type: "text", value: "int oxygenLevel = 30;\n\n" },
      { type: "text", value: "if (oxygenLevel " },
      {
        type: "select",
        id: "conditionKeyword",
        options: ["-- select --", "<", ">=", "=="],
        correct: "<",
      },
      { type: "text", value: "50) {\n\toxygenLevel " },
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
  {
    instructions:
      "PRACTICE: How many times will the loop run if the countdown was set to 10? Select an answer, then select SUBMIT.",
    codeParts: [
      {
        type: "text",
        value: `int countdown = 3;

while (countdown > 0) {
  cout << countdown << endl;
  countdown--;        
}
cout << "Launch!";\n\n`,
      },
      {
        type: "select",
        id: "conditionKeyword",
        options: ["-- select --", "10", "11", "9", "none"],
        correct: "10",
      },
    ],
  },
  {
    instructions:
      "PRACTICE: We will use the right-shift operator (>>) to determine how the laser's binary value changes. Select the correct result after shifting the bits 2 positions to the right, then select SUBMIT.",
    codeParts: [
      {
        type: "text",
        value: `The lasers binary code is 1100 (12). What is the result of laser >> 2?
        
A. 0011 (3)
B. 0110 (6)
C. 1100 (12)\n\n`,
      },
      {
        type: "select",
        id: "conditionKeyword",
        options: ["-- select --", "A", "B", "C"],
        correct: "A",
      },
    ],
  },
  {
    instructions:
      "PRACTICE: Your spaceship has fuel = 75. A pointer named ptr points to fuel. Which expression accesses the fuel value? Select a choice, then select SUBMIT.",
    codeParts: [
      {
        type: "text",
        value: `//POINTERS
int fuel = 100;
int* ptr = &fuel;

cout << *ptr; // Outputs 100

//REFERENCES
int oxygen = 80;
int& ref = oxygen;

ref = 50;

cout << oxygen; // Outputs 50\n\n`,
      },
      {
        type: "select",
        id: "conditionKeyword",
        options: ["-- select --", "ptr", "&ptr", "*ptr", "&fuel"],
        correct: "*ptr",
      },
    ],
  },
  {
    instructions:
      "PRACTICE: Structs and Classes have their differences. Remember: struct members are public by default, while class members are private by default. POP QUIZ: Which keyword makes members public by default in C++? Choose the correct keyword, then select SUBMIT.",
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
      "PRACTICE: Analyze the stringstream containing two numbers: 10 and 30. The program extracts these values into the variables shields and energy, in that order, using the >> operator. Determine which value is stored in energy. Remember: the first extracted value goes into shields, and the second goes into energy. Select with value is stored in ENERGY, then select SUBMIT.",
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
      "PRACTICE: In the //VECTORS section below, determine how many planets are stored in the vector after the new planet is added. Count the original elements and include the newly added planet. Select the correct answer, then select SUBMIT.",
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
      "PRACTICE: Your spaceship throws an exception when oxygen drops below 20. If oxygen is 10, which block handles the exception (TRY, CATCH, NEITHER)? Select the block responsible for handling that error, then select SUBMIT.",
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

/* Stores the live mission objectives and coding challenges.
   Includes starter code, code parts, expected outputs and other information. */
export const missionContents = [
  {
    instructions:
      "MISSION OBJECTIVE: Replace the comment in the welding function with the one C++ statement that restores 25 oxygen points. Use += to add to the existing oxygenLevel value; do not use = to replace it. Run the program with EXECUTE. REMEMBER: = replaces a value, += adds to the current value, and == only compares values.",
    placeholder: "Replace the comment with the C++ statement...",
    correctAnswer: "55",
    hints: [
      "Find the weldMore() function. The repair statement belongs inside its braces.",
      "You need to increase oxygenLevel by 25 without replacing its current value.",
      "Use the += operator. The complete statement is: oxygenLevel += 25;",
    ],
    codeParts: [
      {
        type: "text",
        value: "#include <iostream>\nusing namespace std;\n\nint oxygenLevel = 30;\nbool isBreached = true;\n\n// COMPLETE THE WELDING FUNCTION\nvoid weldMore() {\n\t// Replace this comment with the repair statement.\n}\n\nint main() {\n\tweldMore();\n\tcout << oxygenLevel;\n}\n",
      },
    ],
  },
  {
    instructions:
      "MISSION OBJECTIVE: Stabilize the ship's reactor by draining excess coolant until the temperature reaches a safe operating level. Create a while loop that repeatedly decreases the coolant level by 1 while it remains above the SAFE_LIMIT, then verify that the coolant stabilizes at level 4.",
    placeholder: "Replace the comment with the C++ statement...",
    correctAnswer: "Starting coolant at level 10\nDraining coolant...level 9\nDraining coolant...level 8\nDraining coolant...level 7\nDraining coolant...level 6\nDraining coolant...level 5\nDraining coolant...level 4\nCoolant stablized!",
    hints: [
      "The coolant must keep draining while its level is above the safe limit.",
      "Use a while loop with the condition coolantLevel > SAFE_LIMIT. Decrease the level inside the loop.",
      "Use: (1) while (coolantLevel > SAFE_LIMIT) and (2) coolantLevel--; inside the loop.",
    ],
    codeParts: [
      {
        type: "text",
        value: `#include <iostream>
using namespace std;

int main() {
    const int SAFE_LIMIT = 4;
    int coolantLevel = 10;

    cout << "Starting coolant at level " << coolantLevel << endl;

    //TODO: CREATE A WHILE LOOP THAT CHECKS coolantLevel IS GREATER THAN SAFE_LIMIT
    while (/* (1) ADD YOUR CODE HERE */`,
      },
      {
        type: "input",
        id: "task2_line1",
        correctAnswer: "coolantLevel > SAFE_LIMIT",
      },
      {
        type: "text",
        value: `){
      // (2) DECREASE coolantLevel BY 1
      `,
      },
      {
        type: "input",
        id: "task2_line2",
        correctAnswer: "coolantLevel--;",
      },
      {
        type: "text",
        value: `
      cout << "Draining coolant...level " << coolantLevel << endl;      
    }

    cout << "Coolant stablized!" << endl;
      
    return 0;
}`,
      },
    ],
  },
  {
    instructions:
      "MISSION OBJECTIVE: Repair the ship's hardware register by detecting the active error flag and enabling the communications dish alignment bit. Clear the error flag using bitwise operations, then verify that the alignment bit is successfully enabled. The required alignment needed is value 4 (00000100).",
    placeholder: "Replace the comment with the C++ statement...",
    correctAnswer: "Checking hardware register...\nError detected! Realigning...\nAlignment verified!\nFinal register value: 4",
    hints: [
      "Use bitwise AND (&) to check whether the ERROR_FLAG bit is active.",
      "Use bitwise OR (|) to turn on the ALIGNMENT_MASK bit. Then use bitwise AND with the inverted error mask to clear the error.",
      "The statements are (1) registerValue & ERROR_FLAG, (2) registerValue |= ALIGNMENT_MASK;, (3) registerValue &= ~ERROR_FLAG;, and (4) registerValue & ALIGNMENT_MASK.",
    ],
    codeParts: [
      {
        type: "text",
        value: `
#include <iostream>
using namespace std;

int main() {
  const int ERROR_FLAG = 1 << 0;      // Bit 0
  const int ALIGNMENT_MASK = 1 << 2;  // Bit 2

  int registerValue = 1;              // Error flag is set

  cout << "Checking hardware register..." << endl;

  //TODO: USE BITWISE AND (&) TO CHECK ERROR_FLAG
  if (/* (1) ADD YOUR CONDITION HERE*/`,
      },
      {
        type: "input",
        id: "task3_line1",
        correctAnswer: "registerValue & ERROR_FLAG",
      },
      {
        type: "text",
        value: `) {
    
    cout << "Error detected! Realigning..." << endl;
    // (2) USE BITWISE OR (|) TO ENABLE ALIGNMENT_MASK
    `,
      },
      {
        type: "input",
        id: "task3_line2",
        correctAnswer: "registerValue |= ALIGNMENT_MASK;",
      },
      {
        type: "text",
        value: `
    // (3) CLEAR THE ERROR FLAG USING BITWISE AND (&) WITH THE INVERTED MASK
    `,
      },
      {
        type: "input",
        id: "task3_line3",
        correctAnswer: "registerValue &= ~ERROR_FLAG;",
      },
      {
        type: "text",
        value: `
  }
  if (/* (4) VERIFY THE ALIGNMENT BIT IS ENABLED HERE*/`,
      },
      {
        type: "input",
        id: "task3_line4",
        correctAnswer: "registerValue & ALIGNMENT_MASK",
      },
      {
        type: "text",
        value: `) {
      cout << "Alignment verified!" << endl;
  }
  cout << "Final register value: " << registerValue << endl;

  return 0;
}`,
      },
    ],
  },
  {
    instructions:
      "MISSION OBJECTIVE: Restore the ship's power by redirecting the activeGrid pointer from the offline Main Generator to the online Emergency Battery. Use the correct memory address to reroute the pointer, then verify that the emergency power source is online.",
    correctAnswer: "Current source: Main Generator\nNew source: Emergency Battery\nPower online: true",
    hints: [
      "activeGrid is a pointer. It currently stores the address of MainGenerator.",
      "To redirect the pointer, assign it the address of EmergencyBattery using the address-of operator (&).",
      "Use: (1) activeGrid = &EmergencyBattery;",
    ],
    codeParts: [
      {
        type: "text",
        value: `#include <iostream>
#include <string>
using namespace std;

struct PowerSource {
  string name;
  bool isOnline;
};

int main() {
  PowerSource MainGenerator = {"Main Generator", false};
  PowerSource EmergencyBattery = {"Emergency Battery", true};

  PowerSource* activeGrid = &MainGenerator;

  cout << "Current source: " << activeGrid->name << endl;

  // (1) REROUTE activeGrid TO EmergencyBattery
  `,
      },
      {
        type: "input",
        id: "task4_line1",
        correctAnswer: "activeGrid = &EmergencyBattery;",
      },
      {
        type: "text",
        value: `
  cout << "New source: " << activeGrid->name << endl;
  cout << "Power online: " << boolalpha << activeGrid->isOnline << endl;
    
  return 0;
}`,
      },
    ],
  },
  {
    instructions:
      "MISSION OBJECTIVE: Restore the corrupted navigation coordinates. Read the fresh X, Y, and Z values, then create a new Coordinate object and assign it to currentPosition. Execute the program to verify the restored coordinates.",
    correctAnswer: "Telemetry restored!\nX: 100\nY: 200\nZ: 300",
    hints: [
      "The Coordinate struct contains three fields: x, y, and z.",
      "Create a new Coordinate object using the freshX, freshY, and freshZ variables in that order.",
      "Use: (1) Coordinate freshPosition = {freshX, freshY, freshZ}; Then assign it using (2) currentPosition = freshPosition;",
    ],
    codeParts: [
      {
        type: "text",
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
    hints: [
      "Use the input stringstream to read one word at a time into item.",
      "Only append an item when it equals the string \"fuel\". Use the == comparison operator.",
      "Use (1) input >> item, (2) if (item == \"fuel\"), (3) cleanData += \" \";, and (4) cleanData += item;. Add a space before each fuel entry after the first.",
    ],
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
    hints: [
      "The damaged fuses are stored at indexes 1, 2, and 4. Remember that vector indexes start at 0.",
      "Replace each damaged Fuse object with a new Fuse whose isBlown value is false.",
      "Use (1) fuses[1] = Fuse{false}; (2) fuses[2] = Fuse{false}; and (3) fuses[4] = Fuse{false};",
    ],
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
        value: "\n    // (2) REPLACE THE BLOWN FUSE AT INDEX 2\n    ",
      },
      {
        type: "input",
        id: "task7_line2",
        placeholder: "input for line 2 here",
        correctAnswer: "fuses[2] = Fuse{false};",
      },
      {
        type: "text",
        value: "\n    // (3) REPLACE THE BLOWN FUSE AT INDEX 4\n    ",
      },
      {
        type: "input",
        id: "task7_line3",
        placeholder: "input for line 3 here",
        correctAnswer: "fuses[4] = Fuse{false};",
      },
      {
        type: "text",
        value: "\n    // CHECK EVERY FUSE\n    for (int i = 0; i < static_cast<int>(fuses.size()); i++) {\n        cout << \"Fuse\" << i << \":\"\n              << (fuses[i].isBlown ? \"BLOWN\" : \"OK\") << endl;\n    }\n    return 0;\n}",
      },
    ],
  },
  {
    instructions:
      "MISSION OBJECTIVE: The engine ignition sequence has encountered a critical system failure that could jeopardize the ship. Complete the try-catch structure to detect the error, safely shut down the engine, and keep the control system online.",
    correctAnswer: "Starting engine ignition...\nERROR: Engine system failure!\nEngine safely shut down.\nControl system remains online.",
    hints: [
      "The ignition sequence should be inside a try block because it may encounter an exception.",
      "When systemFailure is true, throw a runtime_error. Then add a catch block that accepts a runtime_error reference named e.",
      "Use (1) try (add this before the open curly bracket in line 8), (2) throw runtime_error(\"Engine system failure!\");, and (3) catch (const runtime_error& e) (add this before the open curly bracket in line 18).",
    ],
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
        value: "{\n        cout << \"Starting engine ignition...\" << endl;\n\n        if (systemFailure) {\n           // (2) WRITE A THROW STATEMENT THAT OUTPUTS \"Engine system failure!\"\n\n           ",
      },
      {
        type: "input",
        id: "task8_line2",
        placeholder: "input for line 2 here",
        correctAnswer: "throw runtime_error(\"Engine system failure!\");",
      },
      {
        type: "text",
        value: "}\n           cout << \"Engine started successfully!\" << endl;\n    }\n    // (3) WRITE A CATCH STATEMENT FOR THE runtime_error AND ASSIGN IT VARIABLE e\n    ",
      },
      {
        type: "input",
        id: "task8_line3",
        placeholder: "input for line 3 here",
        correctAnswer: "catch (const runtime_error& e)",
      },
      {
        type: "text",
        value: "{\n           cout << \"ERROR: \" << e.what() << endl;\n           cout << \"Engine safely shut down.\" << endl;\n    }\n\n    cout << \"Control system remains online.\" << endl;\n\n    return 0;\n}",
      },
    ],
  },
];
