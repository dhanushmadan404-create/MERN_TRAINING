async function Submit(num){

 let response;

 switch(num){

    case 1:
        response = await axios.get("http://localhost:8080/")
        break;

    case 2:
        response = await axios.post("http://localhost:8080/post",{
            id:5,
            name:"Dhanush",
            age:19
        })
        break;

    case 3:
        response = await axios.put("http://localhost:8080/put/1",{
            name:"kumar",
            age:10
        })
        break;

    case 4:
        response = await axios.delete("http://localhost:8080/delete/1")
        break;

    default:
        response = await axios.patch("http://localhost:8080/",{
            name:"Dhanush",
            age:19
        })
 }

 console.log(response.data)
}