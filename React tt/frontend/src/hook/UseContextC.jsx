import { useContext } from "react";
import { value } from "./UseContext";   // ✅ named import

function Name() {
  const Aim = useContext(value);         // ✅ inside component

  return <h3>Answer is {Aim}</h3>;
}

export default Name;
