import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Components/Card.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <div>
        <h1 className='text-center text-red-500 text-bold text-xl'>Cities In The World</h1>
      </div>
      <div className='relative flex flex-wrap justify-center align-items-center'>
      <Card image={"paris.jpg"} city={"Paris"} description={"City of Love!"}/>

      </div>
    </div>
    </>
  )
}

export default App
