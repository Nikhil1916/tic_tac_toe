import { useState } from "react";
import GameBoard from "./components/GameBoard";
import PlayersInfo from "./components/PlayersInfo";
import Log from "./components/Log";
import { getWinner } from "./utils/winner.service";
import GameOver from "./components/GameOver";

const deriveActivePlayer = (turns) => {
  return turns?.length>0 && turns[0].player == "X" ? "O" : "X";
}
const PLAYERS = {
  "X": "player 1",
  "O": "player 2",
}

function App() {
  const [playersName, setPlayersName] = useState(PLAYERS);
  const [turn, setTurn] = useState([]);
  const activePlayer = deriveActivePlayer(turn || []);
  // console.log(turn);
  const winner = getWinner(turn || []);
  const hasDraw = turn.length == 9 && !winner;
  const handleGameBoard = (rowIdx, colIdx) => {
    setTurn((prev) => {
      if(winner) return prev;
      const currentPlayer = deriveActivePlayer(prev);
      const newTurns = [
        {
          square: {
            rowIdx,
            colIdx,
          },
  
          player: currentPlayer,
        },
  
        ...prev,
      ];
      return newTurns;
    });
  };

  return (
    <main>
      <div id="game-container">
        <PlayersInfo
          handlePlayerNameChange={(symbol, name)=>{
            setPlayersName((prev)=>{
              return {
                ...prev,
                [symbol]: name
              }

            })
          }}
          playersName={playersName}
          activePlayer={activePlayer}
        />
        {(winner || hasDraw) ? (
          <>
            <p>Winner is {winner}</p>
            <GameOver onReset={()=>setTurn([])} winner={winner == "X" ? playersName.X : playersName.O} hasDraw={hasDraw} />
          </>
        ) : (
          <GameBoard
            turn={turn}
            activePlayer={activePlayer}
            handleGameBoard={handleGameBoard}
          />
        )}
      </div>
      <Log logs={turn} />
    </main>
  );
}

export default App;
