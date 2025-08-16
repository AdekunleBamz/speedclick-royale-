import React, { useState } from 'react';
import { createRoom } from '../lib/api';

interface RoomLobbyProps {
  onJoinRoom: (roomId: string) => void;
}

const RoomLobby: React.FC<RoomLobbyProps> = ({ onJoinRoom }) => {
  const [roomName, setRoomName] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);

  const handleCreateRoom = async () => {
    const room = await createRoom(roomName, isPrivate);
    onJoinRoom(room.id);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Room Name"
        value={roomName}
        onChange={(e) => setRoomName(e.target.value)}
        className="p-2 rounded bg-gray-800"
      />
      <label className="ml-4">
        <input
          type="checkbox"
          checked={isPrivate}
          onChange={(e) => setIsPrivate(e.target.checked)}
        />
        Private
      </label>
      <button onClick={handleCreateRoom} className="ml-4 p-2 bg-blue-500 rounded">
        Create Room
      </button>
    </div>
  );
};

export default RoomLobby;
