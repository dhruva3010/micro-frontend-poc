import React, { useState } from 'react';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="remote-app-1">
      <div className="card">
        <h2>📱 Remote Application 1</h2>
        <p className="description">
          This is a micro frontend loaded dynamically from port 3001 using Module Federation
        </p>

        <div className="counter-section">
          <h3>Interactive Counter Demo</h3>
          <div className="counter">
            <button onClick={() => setCount(count - 1)}>-</button>
            <span className="count">{count}</span>
            <button onClick={() => setCount(count + 1)}>+</button>
          </div>
          <button className="reset-btn" onClick={() => setCount(0)}>Reset</button>
        </div>

        <div className="info-section">
          <h3>Features:</h3>
          <ul>
            <li>✅ Independently deployable</li>
            <li>✅ Shares React dependencies with host</li>
            <li>✅ Hot Module Replacement enabled</li>
            <li>✅ Can run standalone or embedded</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
