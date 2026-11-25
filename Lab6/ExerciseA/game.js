// Game state variables
let playerName = "";
let gameStarted = false;
let wins = 0;
let losses = 0;
let draws = 0;
let roundCount = 0;
let results = [];

// Starts the game after validating the player's name
function startGame() {
  const inputVal = document.getElementById("playerName").value.trim();
  if (inputVal === "") {
    alert("Please enter your name.");
    return;
  }

  playerName = inputVal;
  gameStarted = true;
  document.getElementById("welcomeMsg").innerHTML = "Welcome, " + playerName + "!";
  document.getElementById("startTime").innerHTML = "Started on: " + new Date().toString();
}

// Returns a random computer choice from ["rock", "paper", "scissors"]
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  const index = Math.floor(Math.random() * 3);
  return choices[index];
}

// Plays one round, updates images, score, result colour, and history table
function playRound(playerChoice) {
  if (!gameStarted) {
    alert("Click Start Game first.");
    return;
  }

  const computerChoice = getComputerChoice();
  roundCount++;

  // Update player and computer choice images
  document.getElementById("playerImg").src = playerChoice + ".png";
  document.getElementById("computerImg").src = computerChoice + ".png";

  let outcome = "";
  let message = "";
  let colour = "";

  // Determine round winner using if...else
  if (playerChoice === computerChoice) {
    outcome = "Draw";
    message = "Round " + roundCount + ": Draw! Both chose " + playerChoice + ".";
    colour = "grey";
    draws++;
  } else if (
    (playerChoice === "rock" && computerChoice === "scissors") ||
    (playerChoice === "scissors" && computerChoice === "paper") ||
    (playerChoice === "paper" && computerChoice === "rock")
  ) {
    outcome = "Win";
    message = "Round " + roundCount + ": " + playerName + " Win! (" + playerChoice + " beats " + computerChoice + ")";
    colour = "green";
    wins++;
  } else {
    outcome = "Lose";
    message = "Round " + roundCount + ": Lose! (" + computerChoice + " beats " + playerChoice + ")";
    colour = "red";
    losses++;
  }

  // Update result text and colour
  const resultEl = document.getElementById("result");
  resultEl.innerHTML = message;
  resultEl.style.color = colour;

  // Update scoreboard counts
  document.getElementById("wins").innerHTML = wins;
  document.getElementById("losses").innerHTML = losses;
  document.getElementById("draws").innerHTML = draws;

  // Store result and append row to history table
  results.push(outcome);
  const newRow =
    "<tr>" +
    "<td>" + roundCount + "</td>" +
    "<td>" + playerChoice + "</td>" +
    "<td>" + computerChoice + "</td>" +
    "<td>" + outcome + "</td>" +
    "</tr>";
  document.getElementById("historyBody").innerHTML += newRow;
}

// Counts wins with a for loop and displays total rounds and win percentage
function showSummary() {
  let winCount = 0;
  for (let i = 0; i < results.length; i++) {
    if (results[i] === "Win") {
      winCount++;
    }
  }

  const totalRounds = results.length;
  const percentage = totalRounds > 0 ? Math.round((winCount / totalRounds) * 100) : 0;
  document.getElementById("summary").innerHTML =
    "You played " + totalRounds + " rounds and won " + percentage + "%";
}

// Resets scores, results array, history table, and messages
function resetGame() {
  wins = 0;
  losses = 0;
  draws = 0;
  roundCount = 0;
  results = [];
  gameStarted = false;


 document.getElementById("welcomeMsg").innerHTML = "";
  document.getElementById("wins").innerHTML = "0";
   document.getElementById("losses").innerHTML = "0";
  document.getElementById("playerName").value = "";
  document.getElementById("draws").innerHTML = "0";
  document.getElementById("historyBody").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("result").style.color = "";
  document.getElementById("summary").innerHTML = "";
}