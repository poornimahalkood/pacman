import React, { useState, useEffect } from "react";
import Header from "./Components/Header";
import Score from "./Components/Score";
import RestartButton from "./Components/RestartButton";
import Board from "./Components/Board";


const boardSize = 10;
const initialWalls = [
  { row: 3, col: 3 },
  { row: 3, col: 4 },
  { row: 6, col: 6 },
  { row: 2, col: 7 },
  { row: 7, col: 2 },
];
const initialGhosts = [
  { row: 0, col: 0 },
  { row: 9, col: 9 },
];

function App() {
  const initializeDots = () => {
    const temp = Array(boardSize)
      .fill()
      .map(() => Array(boardSize).fill(true));
    temp[5][5] = false;
    return temp;
  };

  const [pacman, setPacman] = useState({ row: 5, col: 5 });
  const [dots, setDots] = useState(initializeDots);
  const [ghosts, setGhosts] = useState(initialGhosts);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const handleKeyDown = (e) => {
    if (gameOver) return;
    setPacman((prev) => {
      let { row, col } = prev;
      switch (e.key) {
        case "ArrowUp": row = Math.max(0, row - 1); break;
        case "ArrowDown": row = Math.min(boardSize - 1, row + 1); break;
        case "ArrowLeft": col = Math.max(0, col - 1); break;
        case "ArrowRight": col = Math.min(boardSize - 1, col + 1); break;
        default: break;
      }
      if (initialWalls.some((w) => w.row === row && w.col === col)) {
        row = prev.row; col = prev.col;
      }

      setDots((prevDots) => {
        const newDots = prevDots.map((r) => r.slice());
        if (newDots[row][col]) { newDots[row][col] = false; setScore((s) => s + 1); }
        return newDots;
      });

      return { row, col };
    });
  };

  // Ghost movement
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setGhosts((prev) =>
        prev.map((ghost) => {
          const directions = [
            { dr: -1, dc: 0 }, { dr: 1, dc: 0 },
            { dr: 0, dc: -1 }, { dr: 0, dc: 1 },
          ];
          const move = directions[Math.floor(Math.random() * directions.length)];
          let newRow = ghost.row + move.dr;
          let newCol = ghost.col + move.dc;
          if (newRow < 0 || newRow >= boardSize) newRow = ghost.row;
          if (newCol < 0 || newCol >= boardSize) newCol = ghost.col;
          if (initialWalls.some((w) => w.row === newRow && w.col === newCol)) {
            newRow = ghost.row; newCol = ghost.col;
          }
          return { row: newRow, col: newCol };
        })
      );
    }, 500);
    return () => clearInterval(interval);
  }, [gameOver]);

  // Collision & win check
  useEffect(() => {
    if (ghosts.some((g) => g.row === pacman.row && g.col === pacman.col)) setGameOver(true);
    const remainingDots = dots.flat().filter((d) => d).length;
    if (remainingDots === 0) setGameOver(true);
  }, [pacman, ghosts, dots]);

  useEffect(() => { window.addEventListener("keydown", handleKeyDown); return () => window.removeEventListener("keydown", handleKeyDown); }, [gameOver]);

  const restartGame = () => {
    setPacman({ row: 5, col: 5 });
    setDots(initializeDots());
    setGhosts(initialGhosts);
    setScore(0);
    setGameOver(false);
  };

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh" }}>
      <Header />
      <Score score={score} />
      {/* {gameOver && <h1 style={{ color: "red" }}>{dots.flat().filter((d) => d).length === 0 ? "You Win!" : "Game Over"}</h1>} */}
      {gameOver && (
        <h1 style={{ color: "red" }}>
          {dots.flat().filter((d) => d).length === 0 ? "You Win!" : "Game Over"}
        </h1>
      )}
      <Board pacman={pacman} ghosts={ghosts} walls={initialWalls} dots={dots} />
      {gameOver && <RestartButton restartGame={restartGame} />}
      {!gameOver && <p>Use arrow keys to move Pac-Man 😋</p>}
    </div>
  );
}

export default App;
