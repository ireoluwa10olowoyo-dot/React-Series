

export default function Character({anim="idle",source="public/idle.gif"}){
    switch(anim){
        case "idle":
            source="public/idle.gif"
            break;
        case "hurt":
            source = "public/hurt.png"
            break;
        case "dead":
            source = "public/Dead.gif"
            break;
        case "happy":
            source = "public/Happy.gif"
            break;
        default:
            source="public/idle.gif"

    }
    
    return(
        <>
        <div>
            <img src={source}/>
        </div>
        </>
    )
}