import React from 'react';
import { formatTime } from '../utils/time';

interface GameHUDProps {
  score: number;
  timer: number;
}

const GameHUD: React.FC<GameHUDProps> = ({ score, timer }) => {
  return (
    <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center bg-black bg-opacity-25">
      <div className="text-2xl font-bold">Score: <span className="text-yellow-400">{score}</span></div>
      <div className="text-4xl font-bold text-white">{formatTime(timer)}</div>
    </div>
  );
};

export default GameHUD;
