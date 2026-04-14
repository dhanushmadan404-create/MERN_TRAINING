import bcrypt from "bcrypt"


export async function generatepassword (pass){
    const no_of_rounds=10
    // how many name he salt it
    const salt=await bcrypt.genSalt(no_of_rounds)//get how many by genSalt
    const hashPass=await bcrypt.hash(pass,salt) 

    return hashPass
}
// compare password
export async function PassVerify(PlayLoad,hashPass) {
    return await bcrypt.compare(PlayLoad,hashPass);
    
    
}