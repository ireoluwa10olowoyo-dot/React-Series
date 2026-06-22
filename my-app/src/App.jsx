
import Details from './Details';
import  Family from './Family';
import Goals  from './Goals';
import Hobbies from './Hobbies';
import Personality from './Personality';
import image from "./assets/Image.jpg";

function App() {

  const username = "Ire Olowoyo"

  return (
    <>
     <h1 className="title">{username}</h1> <img className="profile" src={image}/>
     <Details/>
     <Personality/>
     <Hobbies/>
     <Family/>
     <Goals/>
    </>
  )
}

export default App
