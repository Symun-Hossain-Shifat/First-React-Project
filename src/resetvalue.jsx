import { useState } from "react";

export default function Resetvalue () {
    const [value , setvalue ] = useState(0);
    function add () {
        setvalue(value+1);
    }
    function get () {
        if(value < 0) {
            return (
                alert('invalid value')
            )
        }else{
          setvalue(value-1);
        }
        
    }
    function reset () {
        setvalue(value*0)
    }
    return(
        <>
        <p>Value : {value} </p>
        <button onClick = {add}>Add</button>
        <button onClick = {get}>Get</button>
        <button onClick = {reset}>Reset</button>
        </>
    )
}