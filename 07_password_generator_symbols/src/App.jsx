import { useState, useEffect, useCallback } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [password, setPassword] = useState("");
  const [characterAllowed, setCharacterAllowed] = useState(false)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [symbolAllowed,setSymbolAllowed] = useState(false)
  const [length, setLength] = useState(8)

  const passwordGenerator = useCallback(()=>{

    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(characterAllowed){
      str+="";
      str += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    }
    if(numberAllowed){
      str=""
      str+="0123456789";
    }
    if(symbolAllowed){
      str=""
      str+="$%^&.()_={}[]:;<,.?/*~!@"
    }
    if(characterAllowed && numberAllowed){
      str+="";
      str += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    }
    if(characterAllowed && symbolAllowed){
       str+="";
       str += "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz$%^&.()_={}[]:;<,.?/*~!@";
    }
    if(numberAllowed && symbolAllowed){
       str+="";
       str += "0123456789$%^&.()_={}[]:;<,.?/*~!@";
    }
    if(numberAllowed && symbolAllowed && characterAllowed){
      str+="";
      str+="0123456789$%^&.()_={}[]:;<,.?/*~!@ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    }
    for(let i = 0; i<length;i++){
      let index = Math.floor(Math.random() * str.length);
      pass += str.charAt(index);
    }

    setPassword(pass)



  },[length, characterAllowed, symbolAllowed,numberAllowed])

  useEffect(()=>{
    passwordGenerator();

  },[length,characterAllowed,numberAllowed,symbolAllowed,passwordGenerator])

  const copyText = () =>{
    let input  = document.getElementById("myInput");
    navigator.clipboard.writeText(input.value);
  }
  

  return (
    <>
      <div className="bg-blue-900 rounded-lg text-white h-60 mt-50 p-2.5 font-mono shadow-xl shadow-blue-500 border-2 ">
        <h2 className="text-2xl pt-1 text-center">Password Generator Updated</h2>
        <div>
          <input type="text" value={password} onChange={passwordGenerator} id="myInput" className="bg-black w-100 h-7 mt-5 rounded-lg text-lg"/><button onClick={copyText} className="rounded-xl bg-red-500 p-1.5 pl-6 pr-6 ml-2 cursor-pointer hover:bg-red-600 transition duration-300 ease-in-out transform hover:scale-105 text-m">Copy</button>
        </div>
        <div className="mt-4">
          <input type="range" min="1" value={length} onChange={(e) => setLength(Number(e.target.value))} className="w-110 h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"/>
          <p className="text-lg">Length : {length}</p>
        </div>
        <div className="mt-5 ml-7 text-lg"> 
          <input type="checkbox" checked={characterAllowed} className="mr-1.5 w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2" onChange={() => setCharacterAllowed((prev) => !prev)}/>
          <label name="Characters" className="mr-5">Characters</label>
          <input type="checkbox" checked={numberAllowed} className="mr-1.5  w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2" onChange={() => setNumberAllowed((prev) => !prev)}/>
          <label name="Numbers" className="mr-5">Numbers</label>
          <input type="checkbox" checked={symbolAllowed} className="mr-1.5  w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2" onChange={() => setSymbolAllowed((prev) => !prev)}/>
          <label name="Symbols" className="mr-5">Symbols</label>
        </div>

      </div>
     
    </>
  )


  }


  


export default App
