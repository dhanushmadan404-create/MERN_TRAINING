import React,{useEffect, useState} from 'react'
import axios from 'axios'
function Data() {
    const [value,SetValue]=useState([])
    async function Axios() {
        try{

            const response=await axios.get("http://127.0.0.1:8000/api/vendors")
            
            SetValue(response.data)
        } catch(error){
            console.error(error)
        }
        
        
        
    }
    useEffect(()=>{
        Axios()
    },[])
    return (
    value.map((value,index)=>{

        return <div key={index}>Phone:{value.phone_number}</div>
    }
))
}
export default Data