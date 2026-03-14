// ==============================
// STORY OUTLINE (PLANNING STAGE)
// Haunted Bookstore: Blackwood & Co.
// ==============================

// start
// What happens:
// You finish closing duties at Blackwood & Co. as rain taps softly against the windows.
// Just as you turn off the final light, a whisper drifts from the rare books room.
// The voice sounds almost human, but something about it feels wrong.
//
// Choice 1: Investigate the whisper -> rare-books-room
// Choice 2: Check the front door -> front-entrance

// rare-books-room
// What happens:
// The rare books room feels colder than the rest of the store.
// One old book sits open on a table even though you remember locking the glass case earlier.
// Its pages slowly turn by themselves.
//
// Choice 1: Read the open page -> spirit-awakens
// Choice 2: Search the desk and shelves -> hidden-drawer

// front-entrance
// What happens:
// You hurry to the front door, but the deadbolt refuses to turn.
// The Open sign flickers back on by itself.
// In the reflection of the glass, you see a shadow standing somewhere behind you in the store.
//
// Choice 1: Try forcing the door open -> ending-trapped
// Choice 2: Follow the reflection deeper into the store -> locked-office

// spirit-awakens
// What happens:
// As you read the page, ink begins to rise from the paper like smoke.
// It forms the figure of a woman dressed like an old bookseller.
// She watches you carefully, as if deciding whether you belong here.
//
// Choice 1: Demand to be released -> ending-trapped
// Choice 2: Listen to what the spirit has to say -> ending-truth

// hidden-drawer
// What happens:
// While searching the desk, you discover a hidden drawer.
// Inside is a brittle note that reads: "Some stories are never meant to end."
// There is also a staircase leading toward the store’s upstairs office.
//
// Choice 1: Take the note upstairs -> locked-office
// Choice 2: Leave immediately and search for another exit -> ending-escape

// locked-office
// What happens:
// Upstairs you find a dusty office filled with ledgers and handwritten manuscripts.
// One ledger describes strange events tied to a cursed manuscript that was never completed.
// The whispering downstairs grows louder as you read.
//
// Choice 1: Finish reading the ledger carefully -> ending-truth
// Choice 2: Panic and try to escape the building -> ending-escape

// ending-escape
// Ending Title: Escaped at Dawn
// What happens:
// You find a side exit and burst into the cold morning air.
// When you look back, Blackwood & Co. appears abandoned,
// its windows dark and dusty as if it has been closed for years.
// You never return, but sometimes you still hear whispers when you pass by bookstores.

// ending-trapped
// Ending Title: Lost Between the Shelves
// What happens:
// The aisles stretch farther and farther as you walk.
// The exit disappears behind you.
// Slowly you realize the terrible truth: you are no longer inside the bookstore.
// You have become part of its story.

// ending-truth
// Ending Title: The Story Completed
// What happens:
// By understanding the unfinished manuscript, you help the spirit complete the story.
// The whispering fades and the store grows quiet again.
// When you unlock the door, the morning sun spills inside for the first time in years.

const storyNodes = {
  start: {
    id: "start",
    text: "You finish closing duties at Blackwood & Co. as rain taps softly against the windows. Just as you turn off the final light, a whisper drifts from the rare books room.",
    choices: [
      { text: "Investigate the whisper.", nextId: "rare-books-room" },
      { text: "Check the front door.", nextId: "front-entrance" },
    ],
    isEnding: false,
  },

  "rare-books-room": {
    id: "rare-books-room",
    text: "The rare books room feels colder than the rest of the store. One old book sits open on a table even though you remember locking the glass case earlier. Its pages slowly turn by themselves.",
    choices: [
      { text: "Read the open page.", nextId: "spirit-awakens" },
      { text: "Search the desk and bookshelves.", nextId: "hidden-drawer" },
    ],
    isEnding: false,
  },

  "front-entrance": {
    id: "front-entrance",
    text: "You hurry to the front door, but the deadbolt refuses to turn. The Open sign flickers back on by itself. In the reflection of the glass, you see a shadow standing somewhere behind you in the store.",
    choices: [
      { text: "Try forcing the door open.", nextId: "ending-trapped" },
      {
        text: "Follow the reflection deeper into the store.",
        nextId: "locked-office",
      },
    ],
    isEnding: false,
  },

  "spirit-awakens": {
    id: "spirit-awakens",
    text: "As you read the page, ink begins to rise from the paper like smoke. It forms the figure of a woman dressed like an old bookseller. She watches you carefully, as if deciding whether you belong here.",
    choices: [
      { text: "Demand to be released.", nextId: "ending-trapped" },
      { text: "Listen to what the spirit has to say.", nextId: "ending-truth" },
    ],
    isEnding: false,
  },

  "hidden-drawer": {
    id: "hidden-drawer",
    text: "While searching the desk, you discover a hidden drawer. Inside is a note that reads: 'Some stories are never meant to end.' There is also a staircase leading to the store's upstairs office.",
    choices: [
      { text: "Take the note upstairs.", nextId: "locked-office" },
      {
        text: "Leave immediately and try to find another exit.",
        nextId: "ending-escape",
      },
    ],
    isEnding: false,
  },

  "locked-office": {
    id: "locked-office",
    text: "Upstairs you find a dusty office filled with ledgers and handwritten manuscripts. One ledger describes strange events tied to a cursed manuscript that was never completed. The whispering downstairs grows louder as you read.",
    choices: [
      { text: "Finish reading the ledger carefully.", nextId: "ending-truth" },
      {
        text: "Panic and try to escape the building.",
        nextId: "ending-escape",
      },
    ],
    isEnding: false,
  },

  "ending-escape": {
    id: "ending-escape",
    text: "You find a side exit and burst into the cold morning air. When you look back, Blackwood & Co. appears abandoned. The windows are dark and dusty as if it has been closed for years. You never return, but sometimes you still hear whispers when you pass by the bookstore.",
    choices: [],
    isEnding: true,
    endingTitle: "Escaped at Dawn",
  },

  "ending-trapped": {
    id: "ending-trapped",
    text: "The aisles stretch farther and farther as you walk. The exit disappears behind you. Slowly you realize the terrible truth: you are no longer inside the bookstore. You have become part of its story.",
    choices: [],
    isEnding: true,
    endingTitle: "Lost Between the Shelves",
  },

  "ending-truth": {
    id: "ending-truth",
    text: "By understanding the unfinished manuscript, you help the spirit complete the story. The whispering fades and the store grows quiet again. When you unlock the door, the morning sun spills inside for the first time in years.",
    choices: [],
    isEnding: true,
    endingTitle: "The Story Completed",
  },
};

//console.log(Object.keys(storyNodes));
let currentSceneId = "start";
const visitedScenes = [];

function getCurrentScene(sceneId) {
  return storyNodes[sceneId];
}

//console.log(getCurrentScene("start"));

function displayScene(sceneId) {
  const scene = getCurrentScene(sceneId);

 console.log("---------------");
 console.log(scene.text);
 console.log("");

  if (scene.isEnding) {
    console.log(`-- ${scene.endingTitle} --`);
  } else {
    for (let i = 0; i < scene.choices.length; i++) {
      console.log(`${i + 1}. ${scene.choices[i].text}`);
    }
  }
}
//displayScene("ending-escape");
 
function makeChoice(sceneId, choiceNumber) {
  const scene = getCurrentScene(sceneId);
  const selectedChoice = scene.choices[choiceNumber - 1];

  visitedScenes.push(sceneId);

  return selectedChoice.nextId;
}

//console.log(makeChoice("start", 1));
//console.log(visitedScenes);

function restartGame() {
  currentSceneId = "start";
  visitedScenes.length = 0;
}

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function runGame() {
  const scene = getCurrentScene(currentSceneId);
  displayScene(currentSceneId);

  if (scene.isEnding) {
    askAfterEnding();
  } else {
    console.log(`${scene.choices.length + 1}. Quit`);
    askForInput(scene);
  }
}

function askForInput(scene) {
  rl.question("\nChoose an option: ", (input) => {
    const choiceNumber = Number(input);

    if (Number.isNaN(choiceNumber)) {
      console.log("Please enter a valid number.");
      runGame();
      return;
    }

    if (choiceNumber === scene.choices.length + 1) {
      console.log("Thanks for playing!");
      rl.close();
      return;
    }

    if (choiceNumber < 1 || choiceNumber > scene.choices.length) {
      console.log("That is not a valid choice.");
      runGame();
      return;
    }

    currentSceneId = makeChoice(currentSceneId, choiceNumber);
    runGame();
  });
}

function askAfterEnding() {
  console.log("1. Play Again");
  console.log("2. Quit");

  rl.question("\nChoose an option: ", (input) => {
    const choiceNumber = Number(input);

    if (choiceNumber === 1) {
      restartGame();
      runGame();
    } else if (choiceNumber === 2) {
      console.log("Thanks for playing!");
      rl.close();
    } else {
      console.log("That is not a valid choice.");
      askAfterEnding();
    }
  });
}

runGame();
