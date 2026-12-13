// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NonFungibleToken is ERC721, Ownable {
    constructor (
        string memory name_, 
        string memory symbol_,
        address recipient
    ) ERC721(name_, symbol_) Ownable(_msgSender()) {
        _mint(recipient, 0);
    }
}