// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title AVIToken
 * @author Avinash
 * @notice ERC-20 token with mint and burn functionality
 * @dev Built on OpenZeppelin contracts for security and standards compliance
 */
contract AVIToken is ERC20, ERC20Burnable, Ownable {

    uint256 public constant MAX_SUPPLY = 1_000_000 * 10 ** 18; // 1 million AVI tokens

    event TokensMinted(address indexed to, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);

    constructor(address initialOwner)
        ERC20("AVI Token", "AVI")
        Ownable(initialOwner)
    {
        // Mint 100,000 tokens to the deployer on launch
        _mint(initialOwner, 100_000 * 10 ** decimals());
    }

    /**
     * @notice Mint new tokens — only the owner can call this
     * @param to Recipient address
     * @param amount Number of tokens to mint (in wei, i.e. multiply by 10^18)
     */
    function mint(address to, uint256 amount) public onlyOwner {
        require(totalSupply() + amount <= MAX_SUPPLY, "AVIToken: exceeds max supply");
        _mint(to, amount);
        emit TokensMinted(to, amount);
    }

    /**
     * @notice Returns token details for frontend display
     */
    function getTokenInfo() external view returns (
        string memory tokenName,
        string memory tokenSymbol,
        uint256 tokenTotalSupply,
        uint256 maxSupply,
        uint8 tokenDecimals
    ) {
        return (name(), symbol(), totalSupply(), MAX_SUPPLY, decimals());
    }
}
