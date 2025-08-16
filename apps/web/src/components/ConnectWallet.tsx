import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import Leaderboard from '../../../../contracts/artifacts/contracts/Leaderboard.sol/Leaderboard.json';

const contractAddress = 'YOUR_CONTRACT_ADDRESS'; // Replace with your contract address

const ConnectWallet: React.FC = () => {
  const [account, setAccount] = useState<string | null>(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.send('eth_requestAccounts', []);
        setAccount(accounts[0]);
      } catch (error) {
        console.error(error);
      }
    } else {
      alert('Please install MetaMask!');
    }
  };

  const submitHighScore = async (score: number) => {
    if (window.ethereum && account) {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const signer = await provider.getSigner();
        const contract = new ethers.Contract(contractAddress, Leaderboard.abi, signer);
        const tx = await contract.setHighScore(account, score);
        await tx.wait();
        alert('High score submitted!');
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div>
      {account ? (
        <div>
          <p>Connected: {account}</p>
          <button onClick={() => submitHighScore(100)} className="p-2 bg-blue-500 rounded mt-2">
            Submit High Score
          </button>
        </div>
      ) : (
        <button onClick={connectWallet} className="p-2 bg-green-500 rounded">
          Connect Wallet
        </button>
      )}
    </div>
  );
};

export default ConnectWallet;
