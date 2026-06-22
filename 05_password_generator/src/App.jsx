import { useState, useCallback, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Length from './Components/Length.jsx'
import './App.css'

function App() {
    const [characterAllowed,setCharacterAllowed] = useState(false)
    const [numberAllowed,setNumberAllowed] = useState(false)
    const [length,setLength] = useState(8)
    const [password,setPassword] = useState("")

    const passwordGenerator = useCallback(()=>{
      let pass = "";
      let str = "ABCDEFGHIJKLMONPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz" // base characters

      if(characterAllowed){
        str += "!@#$%^&*-_+[]{}~`"
      }
      if(numberAllowed){
        str +="0123456789"
      }

      for(let i=0;i<length;i++){
        const charIndex = Math.floor(Math.random()*str.length);
        pass+=str.charAt(charIndex);

      }

      setPassword(pass);




    },[length,numberAllowed,characterAllowed]
    )


   useEffect(() =>{
        passwordGenerator();
    }, [length,numberAllowed,characterAllowed,passwordGenerator]);
    

    const copyText = () =>{
      const input = document.getElementById("myInput");
      navigator.clipboard.writeText(input.value);
    }
    



  return (
    <>
    <div className="bg-red-500">
      <div>
      <h2 className="text-2xl">Password Generator</h2>
      <input  type="text" value={password} className="bg-white text-black w-100" onChange={passwordGenerator} id="myInput"/><button className="cursor-pointer bg-blue-500 rounded-lg" onClick={copyText}>Copy</button>
      </div>
      <div>
      <input type="range" min="1" max="100" value={length} onChange={(e) => setLength(Number(e.target.value))}/><p>Length: {length}</p>
      <input type="checkbox" name="characters" className="mr-2" checked={characterAllowed} onChange={() => setCharacterAllowed((prev) => !prev)}/>
      <label className="mr-10">characters</label>
      <input type="checkbox" name="number" checked={numberAllowed} onChange={() => setNumberAllowed((prev) => !prev)} className=""/>
      <label className="ml-2">numbers</label>
      </div>
    </div>
      
    </>
  )
}

export default App
