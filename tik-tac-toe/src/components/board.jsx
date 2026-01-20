import { useState } from "react"
import Box from "./box"

const Board =() => {
    const boxes = [1,2,3,4,5,6,7,8,9]
    const [boxtext, setBoxText] = useState([null,null,null,null,null,null,null,null,null])
    const [isXnext, setIsXnext] = useState(true)
    const [lastmove, setlastmove] = useState(null)


    const calculateWinner =(boxtext)=>{
        const Winconditions =[
            [0,1,2],
            [3,4,5],
            [6,7,8],
            [0,3,6],
            [1,4,7],
            [2,5,8],
            [0,4,8],
            [2,4,6]
        ]

        for (let index=0; index < Winconditions.length; index++){
            const [a,b,c] = Winconditions[index];
            if (boxtext[a] && boxtext[a] === boxtext[b] && boxtext[a] === boxtext[c]){
                console.log("Winner is", boxtext[a])
                return boxtext[a];
            }
            
        }
         return null;
    }

    const calculateDraw = (arr) => {
        return !arr.includes(null);
    }

    const handleClick = (boxIndex) => {
        setlastmove(boxIndex)
        setBoxText(prev=>{

            if (prev[boxIndex]) return prev 

            const newarr = [...prev]
            newarr[boxIndex] = isXnext ? "X" : "O"
    
            setIsXnext(!isXnext)
            return newarr
        })

    }

    const winner = calculateWinner(boxtext)
    const draw = calculateDraw(boxtext)
    const restartGame=()=>{
        setBoxText(Array(9).fill(null));
        setIsXnext(true);
    }

    const undoMove=()=>{
        setBoxText(prev =>{

            const newarr = [...prev]
            newarr[lastmove] = null
            setIsXnext(!isXnext)
            setlastmove(null)
            return newarr
        })
    }

    if (winner){
        return<>
        <p>{winner} has won the game!</p>
         <br />
        <button className="bg-red-500 p-3 rounded-md text-black-500" onClick={restartGame}> Restart </button>
        </>
    }

    if (draw){
        return(
            <>
        <p>Draw</p>
        <button className="bg-red-500 p-3 rounded-md text-black-500" onClick={restartGame}> Restart </button>
            </>
        )     
    }


    return(
            <div className="">
                
           <p className="font-medium text-lg">{isXnext? "Player X":"Player O"}</p>

        <div className="grid grid-cols-3">
            {boxes.map((box, i)=>(
                <Box onClick={()=>handleClick(i)}text={boxtext[i]} />
            ))}
        </div>

        {lastmove !== null && <button className="bg-green-500 px-2 py-1 my-1 rounded-md text-black-500" 
        onClick={undoMove}> Undo </button>}
            </div>
    )
}

export default Board