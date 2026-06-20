import chalk from "chalk"
import { select } from "@inquirer/prompts"
import trivia from "./triviaQuestions.js"

console.clear()
console.log(chalk.bgYellow.black("Welcome to the Retro Video Game Quiz"))
console.log(chalk.yellow(`You will have 10 seconds to answer each question`))
export async function showMainMenu(gameState) {
  const action = await select({
    message: "",
    choices: [
      { name: "Start Game", value: "start" },
      { name: "See Stats", value: "stats" },
      { name: "Reset Stats", value: "reset" },
      { name: "Quit", value: "quit" },
    ],
  })

  switch (action) {
    case "start":
      await startGame(gameState)
      break;
    case "stats":
        console.clear()
      showStats(gameState)
      await select({
        message: 'Select "Back" to return to the main menu',
        choices: [{ name: "Back", value: "back" }],
      })
      console.clear()
      console.log(chalk.bgYellow.black("Welcome to the Retro Video Game Quiz")) //This is just to make the home page appear consistent throughout the experience, without it, this is the only time there isn't something above the menu options
      console.log(chalk.yellow(`You will have 10 seconds to answer each question`))
      await showMainMenu(gameState)
      break;
    case "reset":
        console.clear()
      resetGame(gameState)
      console.log(chalk.blue("Stats have been reset.\n"))
      await showMainMenu(gameState);
      break;
    case "quit":
        console.clear()
      console.log("Thanks for playing!")
      process.exit(0)
  }
}
//Function to ask a single question once startGame begins
async function askQuestion(questionObject, gameState, feedback) {
    console.clear()
    if(feedback !== undefined) {
        console.log(feedback)
        console.log(chalk.blue(`You have answered ${gameState.stats.correct} out of ${gameState.stats.totalQuestions} questions correctly so far\n`)) //after testing I wanted to add a new line at the end to space out the new question from the previous messaging.)
    }
    //leaving in the lines where I tried to use setTimeout for the timer. However, I found that it caused a visual glitch on the question following a timed out question, so I looked for an alternative to try and prevent that.
    //const timeLimit = 10000
    //let timerId
    const answer = await //Promise.race([
        select({
            message: questionObject.question,
            choices: questionObject.choices.map(choice => ({name: choice, value: choice}))
            },
            {signal: AbortSignal.timeout(10000)}
        ).catch((error) => {
            if (error.name === 'AbortPromptError') {
                return 'Out of time!'
            }
            throw error
        })
        //new Promise(resolve => 
            //timerId = setTimeout(() => resolve("Out of time!"), timeLimit))
    //]);
    gameState.stats.totalQuestions++
    if (answer === "Out of time!") {
        gameState.stats.incorrect++
        feedback = chalk.red(`Time's up! The correct answer was ${chalk.bgRed.black(questionObject.answer)}.`)
    } else if (answer === questionObject.answer) {
        //clearTimeout(timerId) --left over from trying to use setTimeout, no longer needed
        gameState.stats.correct++
        feedback = chalk.green(`Correct!`)
    } else {
        //clearTimeout(timerId) --left over from trying to use setTimeout, no longer needed
        gameState.stats.incorrect++
        feedback = chalk.red(`I'm sorry, that's incorrect, the correct answer was ${chalk.bgRed.black(questionObject.answer)}.`)
    }
    return feedback
}
//function handling overall game flow
async function startGame(gameState) {
    let feedback; //establishing here to keep available for the askQuestion function
    const startTime = Date.now() //capturing time before loop starts, i.e. when the player starts the game
    for (const q of trivia) {
        feedback = await askQuestion(q, gameState, feedback)
    }
    console.clear() //required to clear the feedback of question 9
    const endTime = Date.now() //capturing time after loop/game ends
    const gameTime = ((endTime - startTime) /1000).toFixed(1)
    console.log(feedback)
    console.log(chalk.yellow(`\nYour final score is ${gameState.stats.correct} correct out of ${gameState.stats.totalQuestions} total`))
    console.log(chalk.yellow(`You completed the quiz in ${gameTime} seconds!\n`))
        
    //pushing current score to history after game ends so showStats can pull the attempt.
        gameState.history.push({...gameState.stats, gameTime})
        gameState.stats.correct = 0
        gameState.stats.incorrect = 0
        gameState.stats.totalQuestions = 0
    //formatting only: this is here so the home screen doesn't show below the final results.
    await select({
        message: 'Select "Back" to return to the main menu',
        choices: [{ name: "Back", value: "back" }],
      })

      //Below makes the main menu appear as it did when the program first opened.
        console.clear()
        console.log(chalk.bgYellow.black("Welcome to the Retro Video Game Quiz"))
        console.log(chalk.yellow(`You will have 10 seconds to answer each question`))
        await showMainMenu(gameState)
}
//function to show all attempts
function showStats(gameState) {
    //Checking if no attempts have been made
    if (gameState.history.length === 0) {
        console.log(chalk.yellow("No previous attempts, go try the quiz!"))
        return
    }
    gameState.history.forEach((attempt, index) => {
        console.log(chalk.yellow(`Attempt ${index + 1}: ${chalk.green(attempt.correct)} correct answers and ${chalk.red(attempt.incorrect)} incorrect answers in ${attempt.gameTime} seconds.`))
    })
    console.log() //only for formatting purposes/preference: creates a blank line for spacing before it displays the 'press back' prompt.
}
//clearing history with resetGame
function resetGame(gameState) {
    gameState.history = []
}