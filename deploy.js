// const { ethers } = require("hardhat");

// async function main() {
//   console.log("Deploying AVI Token...\n");

//   // Get the deployer account
//   const [deployer] = await ethers.getSigners();
//   console.log("Deploying with account:", deployer.address);

//   const balance = await ethers.provider.getBalance(deployer.address);
//   console.log("Account balance:", ethers.formatEther(balance), "ETH\n");

//   // Deploy the contract
//   const AVIToken = await ethers.getContractFactory("AVIToken");
//   const aviToken = await AVIToken.deploy(deployer.address);

//   await aviToken.waitForDeployment();

//   const contractAddress = await aviToken.getAddress();
//   console.log("AVIToken deployed to:", contractAddress);

//   // Verify initial state
//   const totalSupply = await aviToken.totalSupply();
//   const ownerBalance = await aviToken.balanceOf(deployer.address);

//   console.log("\n--- Token Info ---");
//   console.log("Name:         ", await aviToken.name());
//   console.log("Symbol:       ", await aviToken.symbol());
//   console.log("Total Supply: ", ethers.formatEther(totalSupply), "AVI");
//   console.log("Owner Balance:", ethers.formatEther(ownerBalance), "AVI");
//   console.log("Max Supply:   ", ethers.formatEther(await aviToken.MAX_SUPPLY()), "AVI");

//   console.log("\n--- Next Steps ---");
//   console.log("1. Copy the contract address above");
//   console.log("2. Paste it into frontend/index.html (CONTRACT_ADDRESS variable)");
//   console.log("3. Open frontend/index.html in your browser");
//   if (process.env.ETHERSCAN_API_KEY) {
//     console.log("4. Verify on Etherscan: npx hardhat verify --network sepolia", contractAddress, deployer.address);
//   }
// }

// main()
//   .then(() => process.exit(0))
//   .catch((error) => {
//     console.error(error);
//     process.exit(1);
//   });
