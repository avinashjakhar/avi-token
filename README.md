# AVI Token — ERC-20 Smart Contract on Ethereum

A fully functional ERC-20 token built with Solidity and OpenZeppelin, deployed on the Ethereum Sepolia testnet. Includes a web frontend for interacting with the contract via MetaMask.

**Built by Avinash** — Blockchain Technology undergraduate, Chandigarh Engineering College.

---

## Features

- ERC-20 compliant token (`AVI`) built on OpenZeppelin standards
- Mint tokens (owner only) with a hard cap of 1,000,000 AVI
- Burn tokens to reduce supply
- Transfer tokens between wallets
- Check any wallet's AVI balance
- Web frontend with MetaMask integration
- Full test suite with Hardhat and Chai

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Smart Contract | Solidity 0.8.20 |
| Standards | OpenZeppelin ERC20, Ownable, ERC20Burnable |
| Development | Hardhat |
| Testing | Hardhat + Chai + Ethers.js |
| Frontend | HTML, CSS, JavaScript, Ethers.js v6 |
| Network | Ethereum Sepolia Testnet |

---

## Project Structure

```
avi-token/
├── contracts/
│   └── AVIToken.sol        # ERC-20 smart contract
├── scripts/
│   └── deploy.js           # Deployment script
├── test/
│   └── AVIToken.test.js    # Full test suite
├── frontend/
│   └── index.html          # Web interface
├── .env.example            # Environment variables template
├── hardhat.config.js
└── package.json
```

---

## Getting Started

### 1. Clone and install

```bash
git clone https://github.com/avinashjakhar/avi-token.git
cd avi-token
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
# Edit .env with your private key and RPC URL
```

Get a free Sepolia RPC URL from [Alchemy](https://alchemy.com) or [Infura](https://infura.io).  
Get free Sepolia ETH from [sepoliafaucet.com](https://sepoliafaucet.com).

### 3. Compile the contract

```bash
npm run compile
```

### 4. Run tests

```bash
npm test
```

### 5. Deploy locally

```bash
# Terminal 1 — start a local Hardhat node
npm run node

# Terminal 2 — deploy to local network
npm run deploy:local
```

### 6. Deploy to Sepolia testnet

```bash
npm run deploy:sepolia
```

Copy the deployed contract address from the output.

### 7. Use the frontend

1. Open `frontend/index.html` in your browser
2. Replace `YOUR_CONTRACT_ADDRESS_HERE` with your deployed address
3. Connect MetaMask (set to Sepolia network)
4. Mint, transfer, and burn AVI tokens

---

## Smart Contract

**Contract:** `AVIToken.sol`  
**Token Name:** AVI Token  
**Symbol:** AVI  
**Decimals:** 18  
**Max Supply:** 1,000,000 AVI  
**Initial Supply:** 100,000 AVI (minted to deployer)

### Key Functions

| Function | Access | Description |
|----------|--------|-------------|
| `mint(address, amount)` | Owner only | Mint new tokens up to max supply |
| `burn(amount)` | Token holder | Burn your own tokens |
| `transfer(address, amount)` | Token holder | Send tokens to another address |
| `balanceOf(address)` | Public | Check any wallet's balance |
| `getTokenInfo()` | Public | Returns all token metadata |

---

## Test Results

```
AVIToken
  Deployment
    ✔ Should set the correct token name and symbol
    ✔ Should mint 100,000 tokens to the owner on deployment
    ✔ Should set the correct max supply
    ✔ Should set the deployer as owner
  Minting
    ✔ Should allow owner to mint tokens
    ✔ Should reject minting from non-owner
    ✔ Should not exceed max supply
  Transfers
    ✔ Should transfer tokens between accounts
    ✔ Should fail if sender has insufficient balance
  Burning
    ✔ Should allow token holders to burn their tokens
  Token Info
    ✔ Should return correct token info

11 passing
```

---

## License

MIT
