import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Resume LLM</h1>
        <p>A smart resume tailoring application</p>
      </header>
      <main>
        <section className="content">
          <h2>Upload Your Resume</h2>
          <div className="upload-container">
            <button className="upload-button">Upload Resume</button>
          </div>
          
          <h2>Enter Job Description</h2>
          <div className="job-description">
            <textarea 
              placeholder="Paste your job description here..."
              rows="10"
            ></textarea>
            <button className="submit-button">Tailor Resume</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
