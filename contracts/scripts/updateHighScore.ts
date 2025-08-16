import { ethers } from "hardhat";

async function main() {
  const contractAddress = process.env.CONTRACT_ADDRESS;
  if (!contractAddress) {
    throw new Error("CONTRACT_ADDRESS environment variable not set.");
  }

  const score = 100; // Example score
  const [signer] = await ethers.getSigners();
  const playerAddress = signer.address;

  const Leaderboard = await ethers.getContractFactory("Leaderboard");
  const leaderboard = Leaderboard.attach(contractAddress);

  const tx = await leaderboard.setHighScore(playerAddress, score);
  await tx.wait();

  console.log(`High score of ${score} set for player ${playerAddress}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
