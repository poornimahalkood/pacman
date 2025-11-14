import React from "react";
import Cell from "./Cell";

const Board = ({ pacman, ghosts, walls, dots }) => {
  const boardSize = dots.length;

  return (
    <div>
      //this is impdel .git\index.lock
      {dots.map((row, r) => (
        <div key={r} style={{ display: "flex" }}>
          {row.map((cell, c) => {
            const isPacmanHere = r === pacman.row && c === pacman.col;
            const isGhostHere = ghosts.some((g) => g.row === r && g.col === c);
            const isWallHere = walls.some((w) => w.row === r && w.col === c);
            return (
              <Cell
                key={`${r}-${c}`}
                isPacman={isPacmanHere}
                isGhost={isGhostHere}
                isWall={isWallHere}
                hasDot={cell}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default Board;
