import React from 'react'

const GameOver = ({winner, onReset}) => {
  return (
    <div id='game-over'>
        <h1>Game Over!</h1>
        {winner ? <p>{winner} won!</p> : <p>Game Draw</p>}
        <p><button onClick={onReset}>Restart</button></p>
    </div>
  )
}

export default GameOver