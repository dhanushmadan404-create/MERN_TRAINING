import { useState } from "react";
import shoe1 from "../assets/assets/1.png"
import shoe2 from "../assets/assets/2.png"
import shoe3 from "../assets/assets/3.png"
import Card from "./Card"
const Internal=[ {
       
        Image:shoe1,
        Name:"Snickers-off-White",
        Year:"2024",
        Brand:"NKE",
        Price:"5000"
    },
    {Image:shoe2,
        Name:"Snickers-off-White",
        Year:"2024",
        Brand:"NKE",
        Price:"5000"
    },
    {
        Image:shoe3,
        Name:"Snickers-off-White",
        Year:"2024",
        Brand:"NKE",
        Price:"5000"
    }]
function Data(){
    const[Details,SetData]=useState(Internal)

return(
        <>
        <div >
        {Details.map((detail,index)=>{

           return  <Card key={index} work={detail}/>
        })}
        </div>
        </>
    )
}


export default Data