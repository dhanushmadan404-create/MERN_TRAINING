// name:string

// age:number 
// 
export const validateSchema=(schemas)=>{
   return (req ,res,next)=>{
    const {value,error}=schemas.validate(req.body)
    if(error){
      res.json({
         "error":error
      })
    }
    else{
      next()
    }
   }  
}

