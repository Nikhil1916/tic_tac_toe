import React, { useState } from 'react'

const PlayersInfo = ({playersName, activePlayer,handlePlayerNameChange}) => {
  return (
    <ol id='players' className='highlight-player'>
        <Player isActive={activePlayer == "X"} name={playersName.X} symbol={"X"}  handlePlayerNameChange={handlePlayerNameChange} />
        <Player isActive={activePlayer == "O"} name={playersName.O} symbol={"O"}  handlePlayerNameChange={handlePlayerNameChange} />
    </ol>
  )
}

const Player = ({name, symbol, isActive, handlePlayerNameChange}) => {
    const [playerName, setPlayerName] = useState(name);
    console.log(isActive);
    const [isEdit, setIsEdit] = useState(false);
    const handleEdit = () => {
        setIsEdit((val)=>!val);
        if(isEdit) {
            handlePlayerNameChange(symbol, playerName)
        }
    }

    return (
         <li className={isActive ? 'active' : ''}>
            <span className='player'>
                {!isEdit && <span className='player-name'>{name}</span>}
                {isEdit && <input type='text' value={playerName} onChange={(e)=>setPlayerName(e.target.value)} />}
                <span className='player-symbol'>{symbol}</span>
            </span>
            <button onClick={handleEdit}>{isEdit ? "Save" : "Edit"}</button>
            {/* {isEdit && <button onClick={handleEdit}>Save</button> } */}
        </li>
    )
}

export default PlayersInfo