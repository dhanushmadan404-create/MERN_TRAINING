import { useState } from "react";
import "./Card.css";

function Card({ details }) {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <div className="top">
        <img src={details.image} alt="card" />
      </div>

      <div className="main">
        <div className="one">
          <h1>{details.title}</h1>
          <h2>{details.year}</h2>
          <p>{details.brand}</p>
          <b>{details.price}</b>
        </div>

        <div className="two">
          <h1 onClick={() => setCount(count + 1)}>+</h1>
          <b>Items: {count}</b>
        </div>
      </div>
    </div>
  );
}

export default Card;
