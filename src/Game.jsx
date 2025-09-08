import React from 'react';

const Game = ({ isPayoutSetup }) => {
  return (
    <div className="game-container">
      <h2>Play our new Game!</h2>
      {isPayoutSetup ? (
        <p>Your payout account is set up. You are ready to play!</p>
      ) : (
        <p>Please set up your payout account to be able to play.</p>
      )}
      <button disabled={!isPayoutSetup}>Play Now</button>
    </div>
  );
};

export default Game;
