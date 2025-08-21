import React from 'react';
import { Toolbar } from './components/Toolbar';
import { IllustrationCanvas } from './components/IllustrationCanvas';
import { AgentInterface } from './components/AgentInterface';
import './App.css';

function App() {
  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Toolbar />
      <div className="flex-1 flex">
        <div className="flex-1">
          <IllustrationCanvas />
        </div>
        <AgentInterface />
      </div>
    </div>
  );
}

export default App;
