import {useState} from 'react'

export default function Length(){
    const [length,setLength] = useState(8)

    const handleChange = (event) =>{
        const newValue = Number(event.target.value);
        if(!isNaN(newValue)){
            setLength(newValue);
        }
    }

    return(
        <>
        <input type="range" min="0" max="100" value={length} onChange={handleChange} /> <p>Length: {length}</p>
        </>
    )
}