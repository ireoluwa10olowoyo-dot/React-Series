import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [color,setColor] = useState("white")
 
  
  const changeBgColor = (newColor) =>{
    setColor(newColor)
    
  }



  return (
    <>
    <body className={`bg-${color}-500 relative`}>
      <div className='bg-black rounded-2xl w-120 p-2 absolute top-50 left-1/2 transform -translate-x-1/2'>
        <h1 className={`text-white text-center text-2xl font-bold mt-7 mb-5`}>Background Color Changer</h1>
        <button onClick={() => {changeBgColor("red")}} className="outline-none px-4 py-1 rounded-full text-white shadow-lg hover:opacity-80 cursor-pointer bg-red-500 m-2.5">Red</button>
        <button onClick={() => {changeBgColor("blue")}} className="outline-none px-4 py-1 rounded-full text-white shadow-lg hover:opacity-80 cursor-pointer bg-blue-500 m-2.5">Blue</button>
        <button onClick={() => {changeBgColor("yellow")}} className='outline-none px-4 py-1 rounded-full text-white shadow-lg hover:opacity-80 cursor-pointer bg-yellow-500 m-2.5'>Yellow</button>
        <button onClick={() => {changeBgColor("green")}}  className='outline-none px-4 py-1 rounded-full text-white shadow-lg hover:opacity-80 cursor-pointer bg-green-500 m-2.5'>Green</button>
        <button onClick={() => {changeBgColor("purple")}}  className='outline-none px-4 py-1 rounded-full text-white shadow-lg hover:opacity-80 cursor-pointer bg-purple-500'>Purple</button>
      </div>
      </body>
    </>
  )
}

export default App
