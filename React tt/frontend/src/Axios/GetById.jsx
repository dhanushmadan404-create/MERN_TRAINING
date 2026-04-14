import React,{useState,useEffect} from 'react'
import axios from "axios"
function GetById() {
     const [value,SetValue]=useState([])
    async function Axios() {
        try{

            const response=await axios.get(`/${id}`)
            
            if (response.status!==200){
                console.log("something error:",response.status)
                
            }else{
                console.log(response)
                SetValue(response.data)
            }
        } catch(error){
            console.error(error)
        }
            
        

    }
    useEffect(()=>{
        Axios()
    },[])
  return (
    <div>GetById</div>
  )
}

export default GetById