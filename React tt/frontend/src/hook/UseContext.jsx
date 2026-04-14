import { createContext } from "react";
import Name from "./UseContextC";
export const value = createContext();

const name = "you are the winner";

function ProductA() {
  return (
    <div>
      <h1>Hi This question answer will show in productC</h1>

      <value.Provider value={name}>
        <h1 className="text-red-500">Loading...</h1>
        <Name />
      </value.Provider>
    </div>
  );
}

export default ProductA;
