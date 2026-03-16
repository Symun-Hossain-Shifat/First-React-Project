import { useState } from "react";

export default function Displaytext  () {
    let [text , settext ] = useState('Hello React Learner');
    function show () {
        settext (text = 'Hello React Learner');
    }
    function hide () {
        settext (text = '');
    }
    return (
        <>
        <p>{text} </p>
        <button onClick = {hide}>Text Hide</button>
        <button onClick = {show}>Text Show</button>
        </>
    )
}