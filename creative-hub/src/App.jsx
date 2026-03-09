import React, { useState } from 'react';
import Streaming from './components/Streaming/Streaming';
import Development from './components/Development/Development';
import AI from './components/AI/AI';
import Design from './components/Design/Design';
import ThreeD from './components/ThreeD/ThreeD';

function App() {
  const [activeTab, setActiveTab] = useState('Streaming');

  const renderContent = () => {
    switch (activeTab) {
      case 'Streaming':
        return <Streaming />;
      case 'Development':
        return <Development />;
      case 'AI':
        return <AI />;
      case 'Design':
        return <Design />;
      case 'ThreeD':
        return <ThreeD />;
      default:
        return <Streaming />;
    }
  };

  return (
    <div className="App">
      <h1>Creative Hub</h1>
      <nav style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
        <button onClick={() => setActiveTab('Streaming')}>Streaming</button>
        <button onClick={() => setActiveTab('Development')}>Development</button>
        <button onClick={() => setActiveTab('AI')}>AI</button>
        <button onClick={() => setActiveTab('Design')}>Design</button>
        <button onClick={() => setActiveTab('ThreeD')}>3D Tools</button>
      </nav>
      <main>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
