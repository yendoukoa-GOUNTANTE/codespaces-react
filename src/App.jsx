import React, { useState } from 'react';
import './App.css';
import Payout from './Payout';
import Game from './Game';

function App() {
  const [formData, setFormData] = useState({
    accountHolder: '',
    bankName: '',
    accountNumber: '',
    routingNumber: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Payout data submitted:', formData);
    setIsSubmitted(true);
    alert('Payout information saved! Check the console for the data.');
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Dashboard</h1>
      </header>
      <div className="container">
        <Payout
          formData={formData}
          handleChange={handleChange}
          handleSubmit={handleSubmit}
        />
        <Game isPayoutSetup={isSubmitted} />
      </div>
    </div>
  );
}

export default App;
