import Die from "./die"
import { useState } from "react"
import { nanoid } from "nanoid"
export default function App(){
   const [dice,setDice]=useState(generateAllNewDice())
   
  
   const gameWon = dice.every(die => die.isHeld) && 
dice.every(die => die.value === dice[0].value)
  





  function generateAllNewDice(){
    return new Array(10).fill(0)
    .map(()=> ({ value : Math.ceil(Math.random() *6),
       isHeld: false ,
    id: nanoid()
    }))  
   
   }
  function rollDice(){
     if (gameWon) {
      setDice(generateAllNewDice())
    }
    else{
    setDice(oldDice => oldDice.map(die=>
       die.isHeld ? die: {...die, value : Math.ceil(Math.random() *6)}
    ))
  }
   
  }

 function hold(id) {
  setDice(prevDice =>
    prevDice.map(die =>
      die.id === id
        ? { ...die, isHeld: !die.isHeld }
        : die
    )
  );
}


  const diceElements=dice.map(dieObject=> <Die key={dieObject.id}  value={dieObject.value} isHeld={dieObject.isHeld}  hold={hold} id={dieObject.id} />)

  return(<main>
    <div className="dice-container">
     {diceElements}
    </div>
    <button onClick={rollDice} className="roll-dice" 
    
    >{gameWon ? "New Game":"Roll"}</button>
    
  </main>)
}