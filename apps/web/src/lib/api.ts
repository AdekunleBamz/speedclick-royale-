const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export async function createRoom(name: string, isPrivate: boolean) {
  const response = await fetch(`${BASE_URL}/rooms/create`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, isPrivate }),
  });
  return response.json();
}

export async function getLeaderboard(range: 'day' | 'week' | 'all') {
  const response = await fetch(`${BASE_URL}/leaderboard?range=${range}`);
  return response.json();
}
