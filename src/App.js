import React, { useState } from 'react';
import './App.css';
import SubtitleGenerator from './components/SubtitleGenerator';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>🎬 AI Subtitle Generator</h1>
        <p>Generate subtitles automatically from your videos using speech recognition</p>
      </header>
      <SubtitleGenerator />
    </div>
  );
}

export default App;
