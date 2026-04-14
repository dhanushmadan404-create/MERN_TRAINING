import { useState, useRef, useEffect } from "react";

function UseRef() {
  const [input, setInput] = useState("");
  const userRef = useRef(0);

  useEffect(() => {
    userRef.current = userRef.current + 1;
    if (userRef.current==20){
         userRef.current =0
    }
  });

  return (
    <div>
      <h1>How many changes happening in this page</h1>

      <input
        type="text"
        placeholder="Please Enter your content"
        onChange={(e) => setInput(e.target.value)}
      />

      <h2>Render Count: {userRef.current}</h2>
      <h3>Input Value: {input}</h3>
    </div>
  );
}

export default UseRef;
