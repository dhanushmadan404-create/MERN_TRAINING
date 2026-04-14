import { useEffect, useState } from 'react';
import './Signal.css';

function Signal() {
  const [activeLight, setActiveLight] = useState("red");

  useEffect(() => {
    const changeLight = () => {
      setActiveLight(prev => {
        if (prev === "red") return "yellow";
        if (prev === "yellow") return "green";
        if (prev === "green") return "red";
        return "red"; 
      });
    };

    const interval = setInterval(changeLight, 1000*10);

  }, []);

  return (
    <div className="box">
      <div className="board">
        <div
          className="signal"
          style={{ backgroundColor: activeLight === "red" ? "red" : "aliceblue" }}
        ></div>
        <div
          className="signal"
          style={{ backgroundColor: activeLight === "yellow" ? "yellow" : "aliceblue" }}
        ></div>
        <div
          className="signal"
          style={{ backgroundColor: activeLight === "green" ? "green" : "aliceblue" }}
        ></div>
      </div>
      <div className="stick"></div>
    </div>
  );
}

export default Signal;
