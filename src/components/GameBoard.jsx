import { useEffect, useState } from "react";

const initBoard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];
const GameBoard = ({ handleGameBoard, turn }) => {
//   console.log(turn);
  const gameBoard = [...initBoard?.map(_=>[..._])]
  for (let i = 0; i < turn.length; i++) {
    const { square } = turn[i];
    const { player } = turn[i];
    gameBoard[square["rowIdx"]][square["colIdx"]] = player;
  }
  return (
    <ol id="game-board">
      {gameBoard.map((row, rowIndex) => {
        return (
          <li key={rowIndex}>
            <ol>
              {row.map((col, colIndex) => {
                return (
                  <li key={rowIndex + " " + colIndex}>
                    <button onClick={() => handleGameBoard(rowIndex, colIndex)}>
                      {col}
                    </button>
                  </li>
                );
              })}
            </ol>
          </li>
        );
      })}
    </ol>
  );
};

export default GameBoard;
