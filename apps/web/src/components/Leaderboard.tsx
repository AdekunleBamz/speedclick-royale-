import React, { useState, useEffect } from 'react';
import { getLeaderboard } from '../lib/api';

const Leaderboard: React.FC = () => {
  const [scores, setScores] = useState<any[]>([]);
  const [range, setRange] = useState<'day' | 'week' | 'all'>('all');

  useEffect(() => {
    getLeaderboard(range).then(setScores);
  }, [range]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Leaderboard</h2>
      <div>
        <button onClick={() => setRange('day')}>Day</button>
        <button onClick={() => setRange('week')} className="ml-2">Week</button>
        <button onClick={() => setRange('all')} className="ml-2">All Time</button>
      </div>
      <ul>
        {scores.map((score, index) => (
          <li key={index}>
            {score.user.walletAddress}: {score.score}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Leaderboard;
