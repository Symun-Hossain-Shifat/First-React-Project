import { useState } from "react";

export default function Statefun () {
    const [score , setScore] = useState(0)
    function White () {
        setScore(score+1);
    }
    function Sixincrease () {
        setScore(score+6);
    }
    function Fourincrease () {
        setScore(score+4);
    }
    function single () {
        setScore(score+1);
    }
    return(
        <>
        <h2>score : {score}</h2>
        <button onClick = {White}>Increase single</button>
        <button onClick = {Sixincrease}>Increase six</button>
        <button onClick = {Fourincrease}>Increase four</button>
        <button onClick = {single}>Increase white</button>
        </>
        
    )
}