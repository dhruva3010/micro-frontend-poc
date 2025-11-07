import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';

// Lazy load remote components
const RemoteApp1Component = lazy(() => import('remoteApp1/App'));
const RemoteApp2Component = lazy(() => import('remoteApp2/App'));

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <header className="header">
          <h1>🏠 Micro Frontend POC - Host Application</h1>
          <nav className="nav">
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/app1" className="nav-link">Remote App 1</Link>
            <Link to="/app2" className="nav-link">Remote App 2</Link>
          </nav>
        </header>

        <main className="main">
          <Suspense fallback={<div className="loading">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/app1/*" element={<RemoteApp1Component />} />
              <Route path="/app2/*" element={<RemoteApp2Component />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </BrowserRouter>
  );
}

function Home() {
  return (
    <div className="home">
      <h2>Welcome to the Micro Frontend POC</h2>
      <p>This is a demonstration of Module Federation with 3 separate applications:</p>
      <ul>
        <li><strong>Host App</strong> (Port 3000) - The shell application</li>
        <li><strong>Remote App 1</strong> (Port 3001) - First micro frontend</li>
        <li><strong>Remote App 2</strong> (Port 3002) - Second micro frontend</li>
      </ul>
      <p>Navigate using the links above to see the remote applications loaded dynamically!</p>
    </div>
  );
}

export default App;
