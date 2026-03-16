import { useState } from "react";

export default function Reacpfunc () {

    let [score , setscore] = useState(0);
    function increase () {
        setscore(score+5);
    }
    function minas () {
        setscore(score-2);
    }
    return (
        <>
        <h3>score : {score} </h3>
        <button onClick = {increase}>add Money</button>
        <button onClick = {minas}>minus Money</button>
        </>
        
     )
}