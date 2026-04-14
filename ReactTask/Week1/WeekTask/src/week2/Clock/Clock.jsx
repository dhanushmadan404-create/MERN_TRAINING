import { useState, useRef } from "react";

function Clock() {
  const [seconds, setSeconds] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [hours, setHours] = useState(0);

  // Use useRef to store interval IDs
  const Seconds = useRef(null);
  const Minute = useRef(null);
  const Hour = useRef(null);

  function start() {
    // Only start if not already running
    if (!Seconds.current) {
      Seconds.current = setInterval(() => {
     
        setSeconds(prev => prev==60?1:prev+1);
      }, 1000);

      Minute.current = setInterval(() => {
         if(minutes==60){
            setMinutes(0);
        }
        setMinutes(prev => prev==60?1:prev+1);
      }, 1000 * 60);

      Hour.current = setInterval(() => {
        setHours(prev => prev + 1);
      }, 1000 * 60 * 60); // corrected to 1 hour
    }
  }

  function stop() {
    clearInterval(Seconds.current);
    clearInterval(Minute.current);
    clearInterval(Hour.current);
    Seconds.current = null;
    Minute.current = null;
    Hour.current = null;
  }

  function reset() {
    stop();
    setSeconds(0);
    setMinutes(0);
    setHours(0);
  }

  return (
    <div className="box">
      <h1>
        Timer: {hours}:{minutes}:{seconds}
      </h1>
      <button onClick={start}>Start</button>
      <button onClick={stop}>Stop</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Clock;
