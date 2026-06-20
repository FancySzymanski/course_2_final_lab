import chalk from "chalk";

const trivia = [
  {
    question: `What is the name of the orange ghost in the game ${chalk.yellowBright('Pac-Man?')}`, //Adding in color so that when the player gets to it, the second Pac-Man question is more clearly about a different game
    choices: ["Blinky", "Pinky", "Inky", "Clyde"],
    answer: "Clyde"
  },
  {
    question: "How many worlds are there in the original Super Mario Bros.?",
    choices: ["4", "6", "8", "10"], //since majority of other answers are string value, choosing to use strings here to hopefully keep comparisons more simple for me
    answer: "8"
  },
  {
    question: "What are the building units in Tetris called?",
    choices: ["Tetriminos", "Blocks", "Pieces", "Tetroids"],
    answer: "Tetriminos"
  },
  {
    question: "Who is the player trying to rescue in the original Donkey Kong?",
    choices: ["Princess Peach", "Pauline", "Daisy", "Rosaline"],
    answer: "Pauline"
  },
  {
    question: `What is the name of the orange ghost in the game ${chalk.magenta('Ms. Pac-Man')}?`, //Again adding color to try and signify the difference from the first question
    choices: ["Blinky", "Inky", "Clyde", "Sue"],
    answer: "Sue"
  },
  {
    question: "Which of the following songs does not teleport Link in the Ocarina of Time?",
    choices: ["Minuet of Forest", "Saria's Song", "Prelude of Light", "Requiem of Spirit"],
    answer: "Saria's Song",
  },
  {
    question: "How many lanes of traffic are there on the road in the original Frogger?",
    choices: ["3", "4", "5", "6"], //Same reasoning as the Super Mario Bros. question
    answer: "5"
  },
  {
    question: "In the original Pokemon Red/Blue games, which type is not represented by a gym?",
    choices: ["Rock", "Poison", "Electric", "Ice"],
    answer: "Ice"
  },
  {
    question: "Which of the following characters is not an ally of Sonic the Hedgehog?",
    choices: ["Dr. Eggman", "Tails", "Knuckles", "Amy Rose"],
    answer: "Dr. Eggman"
  },
  {
    question: "What is the name of the large yellow birds that appear in multiple Final Fantasy games?",
    choices: ["Moogles", "Behemoths", "Chocobos", "Tonberry"],
    answer: "Chocobos"
  }
];


export default trivia;