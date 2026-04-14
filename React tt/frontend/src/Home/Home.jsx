// import Nav from "./Home/Nav"

import { useParams } from "react-router-dom";

function Home(){
    const {name}=useParams()
    return(
        <>
        {/* <Nav/> */}
        <div><h1>You will see my task:{name}</h1></div>
        </>
    )
}

export default Home; 