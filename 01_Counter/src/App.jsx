import {useState,useEffect} from 'react'
import './App.css'
import Character from './Character'
function App() {

  

  let [counter, setCounter] = useState(100)
  let [animation,setAnimation] = useState("idle")
  

  const addValue = ()=>{
    if(counter<100){
    setCounter(counter+1)
    setAnimation("idle")
    }
    else if(counter === 100){
      setAnimation("happy")
    }
    
  }

  const decreaseValue = () =>{
    if(counter>0){
    setCounter(prevCounter => prevCounter - 1)
    setCounter(prevCounter => prevCounter - 1)
    setCounter(prevCounter => prevCounter - 1)
    setCounter(prevCounter => prevCounter - 1)
    setCounter(prevCounter => prevCounter - 1)
    setAnimation("hurt")
    }
    else if(counter === 0){
      setAnimation("dead")

    }
    

  }

  return (
    <>
      <div>
        <h1></h1>
        <h2>HP:{counter}/100</h2>
        <button className='' onClick={decreaseValue}>Attack</button>
        <button onClick={addValue}>Heal</button>
      </div>
      <Character anim={animation}/>

    
     
      
    </>
  )
}

export default App
