import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  const leaderboard = await ethers.deployContract("Leaderboard", [deployer.address]);

  await leaderboard.waitForDeployment();

  console.log(`Leaderboard contract deployed to: ${leaderboard.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
