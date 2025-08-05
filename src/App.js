import React, { useState } from 'react';
import './App.css';

function App() {
  const [essay, setEssay] = useState('');
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setFeedback('');

    try {
      const response = await fetch('http://localhost:3000/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ essay })
      });

      const data = await response.json();
      setFeedback(data.feedback || 'No feedback received.');
    } catch (error) {
      setFeedback('Error contacting the server.');
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="App">
      <h1>IELTSfix Essay Feedback</h1>
      <form onSubmit={handleSubmit}>
        <textarea
          rows="10"
          cols="60"
          placeholder="Paste your IELTS essay here..."
          value={essay}
          onChange={(e) => setEssay(e.target.value)}
        />
        <br />
        <button type="submit" disabled={loading}>
          {loading ? 'Sending...' : 'Get Feedback'}
        </button>
      </form>
      <div style={{ marginTop: '20px', whiteSpace: 'pre-wrap' }}>
        {feedback}
      </div>
    </div>
  );
}

export default App;
