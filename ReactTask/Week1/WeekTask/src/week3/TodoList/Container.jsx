import React from "react";
import "../TodoList/Container.css";

function Container({ Data, Delete }) {
  return (
    <div className="Container">
      <p>{Data.content}</p>
      <b>Priority: {Data.priority}</b>

      <button onClick={() => Delete(Data.id)}>
        Delete
      </button>
    </div>
  );
}

export default Container;