import React, { useState } from 'react';
import './Game.css';

const choices = [
  { name: 'rock', emoji: '✊' },
  { name: 'paper', emoji: '✋' },
  { name: 'scissors', emoji: '✌️' }
];

const winSound = new Audio('/win.wav');
const loseSound = new Audio('/lose.wav');
const drawSound = new Audio('/draw.wav');

function Game() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState('');
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [totalGames, setTotalGames] = useState(0);

  const playGame = (choice) => {
    const computer = choices[Math.floor(Math.random() * 3)];
    setPlayerChoice(choice);
    setComputerChoice(computer);
    determineWinner(choice.name, computer.name);
    setTotalGames((prev) => prev + 1);
  };

  const determineWinner = (player, computer) => {
    if (player === computer) {
      setResult("It's a Draw!");
      drawSound.play();
    } else if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'scissors' && computer === 'paper') ||
      (player === 'paper' && computer === 'rock')
    ) {
      setResult('You Win!');
      setPlayerScore((prev) => prev + 1);
      winSound.play();
    } else {
      setResult('You Lose');
      setComputerScore((prev) => prev + 1);
      loseSound.play();
    }
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult('');
    setComputerScore(0);
    setPlayerScore(0);
    setTotalGames(0);
  };

  return (
    <div className="container text-center ">
      <h1 className="title">Rock Paper Scissors</h1>

      <h3 className="score">Score</h3>

      <div className="scoreboard">
        <div className="score-block">
          <div className="badge green">{playerScore}</div>
          <p>🧑 Human</p>
          <p>{playerChoice ? `${playerChoice.emoji} ${playerChoice.name}` : ''}</p>
        </div>
        <div className="score-block">
          <div className="badge red">{computerScore}</div>
          <p>🤖 AI</p>
          <p>{computerChoice ? `${computerChoice.emoji} ${computerChoice.name}` : ''}</p>
        </div>
      </div>

      {result && <h4 className={`result ${result === 'You Lose' ? 'text-danger' : 'text-success'}`}>{result}</h4>}

      <div className="choice-buttons">
        {choices.map((choice) => (
          <button
            key={choice.name}
            className="choice-btn"
            onClick={() => playGame(choice)}
          >
            {choice.emoji} {choice.name}
          </button>
        ))}
      </div>

      <button className="btn btn-outline-secondary mt-3" onClick={resetGame}>Reset</button><br />

      <div className="total-games">
        🎮 Total Games: <strong>{totalGames}</strong>
      </div>
    </div>
  );
}

export default Game;
