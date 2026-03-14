import { useState } from "react";

export default function Bowlercount () {
    const [bowl , setbowl] = useState(0)
    function Bowl () {
        setbowl(bowl+1)
    }
    function Nobowl () {
        setbowl(bowl)
    }
    return ( 
        <>
        <h5>bowl : {bowl % 6 === 0? `one over ${bowl}` : `'${bowl}'`}</h5>
         <button onClick = {Bowl}>bowl count</button>
        <button onClick = {Nobowl}>bowl count</button>
        </>
       
    )
}