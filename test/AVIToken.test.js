const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("AVIToken", function () {
  let aviToken;
  let owner;
  let addr1;
  let addr2;

  const INITIAL_SUPPLY = ethers.parseEther("100000"); // 100,000 AVI
  const MAX_SUPPLY = ethers.parseEther("1000000");    // 1,000,000 AVI

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const AVIToken = await ethers.getContractFactory("AVIToken");
    aviToken = await AVIToken.deploy(owner.address);
    await aviToken.waitForDeployment();
  });

  describe("Deployment", function () {
    it("Should set the correct token name and symbol", async function () {
      expect(await aviToken.name()).to.equal("AVI Token");
      expect(await aviToken.symbol()).to.equal("AVI");
    });

    it("Should mint 100,000 tokens to the owner on deployment", async function () {
      expect(await aviToken.balanceOf(owner.address)).to.equal(INITIAL_SUPPLY);
    });

    it("Should set the correct max supply", async function () {
      expect(await aviToken.MAX_SUPPLY()).to.equal(MAX_SUPPLY);
    });

    it("Should set the deployer as owner", async function () {
      expect(await aviToken.owner()).to.equal(owner.address);
    });
  });

  describe("Minting", function () {
    it("Should allow owner to mint tokens", async function () {
      const mintAmount = ethers.parseEther("500");
      await aviToken.mint(addr1.address, mintAmount);
      expect(await aviToken.balanceOf(addr1.address)).to.equal(mintAmount);
    });

    it("Should reject minting from non-owner", async function () {
      const mintAmount = ethers.parseEther("500");
      await expect(
        aviToken.connect(addr1).mint(addr1.address, mintAmount)
      ).to.be.revertedWithCustomError(aviToken, "OwnableUnauthorizedAccount");
    });

    it("Should not exceed max supply", async function () {
      const overLimit = MAX_SUPPLY; // already 100k minted, this would exceed
      await expect(
        aviToken.mint(addr1.address, overLimit)
      ).to.be.revertedWith("AVIToken: exceeds max supply");
    });
  });

  describe("Transfers", function () {
    it("Should transfer tokens between accounts", async function () {
      const sendAmount = ethers.parseEther("1000");
      await aviToken.transfer(addr1.address, sendAmount);
      expect(await aviToken.balanceOf(addr1.address)).to.equal(sendAmount);
    });

    it("Should fail if sender has insufficient balance", async function () {
      await expect(
        aviToken.connect(addr1).transfer(addr2.address, ethers.parseEther("1"))
      ).to.be.revertedWithCustomError(aviToken, "ERC20InsufficientBalance");
    });
  });

  describe("Burning", function () {
    it("Should allow token holders to burn their tokens", async function () {
      const burnAmount = ethers.parseEther("1000");
      await aviToken.burn(burnAmount);
      expect(await aviToken.totalSupply()).to.equal(INITIAL_SUPPLY - burnAmount);
    });
  });

  describe("Token Info", function () {
    it("Should return correct token info", async function () {
      const info = await aviToken.getTokenInfo();
      expect(info.tokenName).to.equal("AVI Token");
      expect(info.tokenSymbol).to.equal("AVI");
      expect(info.maxSupply).to.equal(MAX_SUPPLY);
      expect(info.tokenDecimals).to.equal(18);
    });
  });
});
