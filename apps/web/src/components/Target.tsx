import React from 'react';

interface TargetProps {
  x: number;
  y: number;
  onClick: () => void;
}

const Target: React.FC<TargetProps> = ({ x, y, onClick }) => {
  return (
    <div
      className="absolute w-16 h-16 bg-red-500 rounded-full cursor-pointer"
      style={{ left: `${x}%`, top: `${y}%` }}
      onClick={onClick}
    />
  );
};

export default Target;
