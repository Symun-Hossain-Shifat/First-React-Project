export default function Firstreact () {
    let numbers = [2,65,45,98,75,15]
    return (
        <>
        <h1>Hello</h1>
   <ul>
      {numbers.map(number => (
        <li key={number}>{number * 2}</li>
      ))}
    </ul>
        </>
    

)
    
}