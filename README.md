# Retro Video Game Trivia

A command-line trivia game using questions based on classic video games. Built as practice for writing JavaScript

## How to Run

Make sure you have [Node.js](https://nodejs.org) installed, then, from the main directory, install dependencies:

```bash
npm install
```

Start the game:

```bash
node bin/index.js
```

## How to Play

- Select "Start Game" from the main menu to begin
- Answer each question by selecting a choice using the arrow keys and Enter
- You have **10 seconds** to answer each question — if time runs out, it's marked incorrect
- After all 10 questions, your final score and completion time are displayed
- View past attempts anytime with "See Stats," or clear your history with "Reset Stats"

## Features

- Clean terminal display and output, preventing clutter while playing
- 10 trivia questions covering classic and retro video games
- Multiple choice answers via an interactive CLI prompt
- Real-time feedback after each question (correct/incorrect/timeout)
- 10-second time limit per question
- Tracks history of past attempts and game duration made since starting the program

## Project Structure
```
├── bin/              
│   ├── index.js            # entry point, launches the main menu
├── src/lib/
│   ├── state.js            # initial game state object
│   ├── gameLogic.js        # menu navigation, game flow, scoring
│   └── triviaQuestions.js  # array of trivia question objects
```

## Built With

- [Node.js](https://nodejs.org)
- [@inquirer/prompts](https://www.npmjs.com/package/@inquirer/prompts) — interactive CLI prompts
- [chalk](https://www.npmjs.com/package/chalk) — terminal text styling


## What I Learned

- Structuring a CLI application across multiple modules with `import`/`export`
- Handling asynchronous user input with `async`/`await`
- Using `@inquirer/prompts` to build a user interface within CLI
- Implementing timers on an interactive prompt using `setTimeout()` and `AbortSignal`
- Debugging real-world library quirks (resolved a terminal rendering glitch caused by an unresolved prompt during a race condition)
