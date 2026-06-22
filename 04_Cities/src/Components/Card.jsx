import { useState } from 'react'


export default function Card({image,city,description}){
    const [active,setActive] = useState(false);



    

    return(
        <>
        <div onClick={() => setActive(!active)}
        className={`group relative h-70 w-90 bg-cover bg-center cursor-pointer rounded-xl overflow-hidden`}
        >
            <img className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-80`} src={image}/>
            <h3 className=" absolute text-white text-3xl font-bold bottom-50 left-30">{city}</h3>
            <div className="absolute text-2xl text-white bottom-40 left-23">{description}</div>
            <div  className={`absolute inset-0  transition-all`}
            style = {{
                backgroundColor:active
                ?"rgba(239,68,68,0.35)":"rgba(0,0,0,0)",
            }}
            ></div>
    
        </div>
        
        </>
    )
}