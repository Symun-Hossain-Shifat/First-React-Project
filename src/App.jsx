import Firstreact from './assets/first'
import Condition  from './condition'
import './App.css'
import Statefun from './state'
import Bowlercount from './bowler'
import Reacpfunc from './reacp'
import Resetvalue from './resetvalue'
import Displaytext from './displaytext'

function App() {
  const name = 'salam islam kamal'

  return (
    <>
     <h1>Hi React </h1>
   {/* <Color></Color>
   <Firstreact>{name}</Firstreact>
   <Data></Data>
   <Singer></Singer>
   <Condition></Condition>
   <Checkdata></Checkdata>
   <Identifyprops data = {'shifat'}></Identifyprops>
   
  <Eventclick></Eventclick>
  <Statefun></Statefun>
  <Bowlercount></Bowlercount> */}
  <Reacpfunc></Reacpfunc>
  <Resetvalue></Resetvalue>
  <Displaytext></Displaytext>
    </>
  
  )
}

function Color (){
  let age = 15 ;
  return (
    <ul>
      <li>shifat {age}</li>
      <li>sristy</li>
      <li>kalam</li>
      <li>jamal</li>
    </ul>
  )
}
  function Data () {
    const {name,age,color} = {name:'shifat',age:56,color:'red'}
    return ( 
     <ul className='list'>
      <li>name :{name}</li>
      <li> age :{age}</li>
      <li> color :{color}</li>

     </ul>

    )
  }
  function Singer () {
    const singers = [
      {name:'tahsan',age:56,firstsong:'ami ki tomay khub birokto korsi'},
      {name:'onupom',age:46,firstsong:'kemon aso'},
      {name:'habib',age:53,firstsong:'sei tumi'},
      {name:'emran',age:55,firstsong:'jano ki tmi'}
    ]
    return (
      <table>
        {singers.map(singer =>(
          <tr className='list'>name : {singer.name} age : {singer.age} Firstsong : {singer.firstsong}</tr>
          
          ))}
      </table>
    )
  }
  function Checkdata () {
  const age = 56;
  const isexist =true;
  if(isexist){
    return 'Done'
  }else{
  return "Not Done"
  }
  }


  function Identifyprops (props) {
   
   console.log(props.data)
   return(props.data)
  }

  function Eventclick () {
    let score = 0;
    
    return(
     <button onClick = {() => {alert('Click successfull')}}>
      CLick me
    </button>
    )
  }
export default App
