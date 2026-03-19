const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying AVI Token...\n");

  const [deployer] = await ethers.getSigners();
  console.log("Deploying with account:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH\n");

  const AVIToken = await ethers.getContractFactory("AVIToken");
  const aviToken = await AVIToken.deploy(deployer.address);

  await aviToken.waitForDeployment();

  const contractAddress = await aviToken.getAddress();
  console.log("AVIToken deployed to:", contractAddress);

  const totalSupply = await aviToken.totalSupply();
  const ownerBalance = await aviToken.balanceOf(deployer.address);

  console.log("\n--- Token Info ---");
  console.log("Name:         ", await aviToken.name());
  console.log("Symbol:       ", await aviToken.symbol());
  console.log("Total Supply: ", ethers.formatEther(totalSupply), "AVI");
  console.log("Owner Balance:", ethers.formatEther(ownerBalance), "AVI");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });