import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './App.css';

function App() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {

    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="clock-container">
      <div className="clock-card">
        <h1>Dynamic Color Clock</h1>
        <p className="time-display">
          {format(time, 'hh:mm:ss a')}
        </p>
        <p className="date-display">
          {format(time, 'EEEE, MMMM do, yyyy')}
        </p>
      </div>
    </div>
  );
}

export default App;