import { useState } from "react"
import { useEffect } from "react"




function UseEffect(){
    const [Second,setTime]=useState(0)
    const [Minute,setMinute]=useState(0)
    const [Hour,setHour]=useState(1)
    useEffect(()=>{
        // second
        if (Second>60){
            setTime(0)
        }else{
        setTimeout(()=>{
            
            setTime(Second+1)

        },[1000])
        }
        // minute
        if(Minute>60){
            setMinute(1)
        }else{
            setInterval(()=>{
                setMinute(Minute+1)
    
            },1000*60)
        }
        // hour
        // second
        if (Hour>12){
            setHour(1)
        }else{
            setInterval(()=>{
                setHour(Hour+1)
    
            },1000*120)
       
        }

    },[Second])   
    return(
        <div className=""> 

        <h1>Time:{Hour} : {Minute} : {Second}</h1>
        </div>
    )
}

export default UseEffect