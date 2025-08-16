import { useState } from 'react';
import { socket } from './lib/socket';
import RoomLobby from './components/RoomLobby';
import GameHUD from './components/GameHUD';
import useGame from './hooks/useGame';
import Target from './components/Target';
import ConnectWallet from './components/ConnectWallet';
import Leaderboard from './components/Leaderboard';

function App() {
  const [room, setRoom] = useState<string | null>(null);
  const { gameState } = useGame(room);

  return (
    <div className="bg-gray-900 text-white min-h-screen flex flex-col items-center p-8 font-sans">
      <header className="w-full max-w-5xl flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">SpeedClick Royale</h1>
        <ConnectWallet />
      </header>

      <main className="w-full max-w-5xl flex flex-grow gap-8">
        <div className="w-2/3 flex flex-col items-center justify-center bg-gray-800 p-8 rounded-lg">
          {!room ? (
            <RoomLobby onJoinRoom={setRoom} />
          ) : (
            <div>
              <h2 className="text-2xl mb-4">Game Room Joined!</h2>
              <button onClick={() => socket.emit('start_game', room)} className="p-2 bg-green-500 rounded mb-4">Start Game</button>
              <div className="relative w-[600px] h-[400px] bg-gray-700 rounded">
                 <GameHUD score={gameState.players[0]?.score ?? 0} timer={gameState.timer} />
                 {gameState.targets.map(target => (
                    <Target key={target.id} x={target.x} y={target.y} onClick={() => {}} />
                 ))}
              </div>
            </div>
          )}
        </div>
        <aside className="w-1/3 bg-gray-800 p-4 rounded-lg">
          <Leaderboard />
        </aside>
      </main>
    </div>
  );
}

export default App;
