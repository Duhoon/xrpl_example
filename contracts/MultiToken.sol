// SPDX-License-Identifier: MIT
pragma solidity ^0.8.26;

import "@openzeppelin/contracts/token/ERC1155/ERC1155.sol";

contract MultiToken is ERC1155 {
    constructor(string memory base_uri) ERC1155(base_uri) {}

    function mint(address to, uint256 id, uint256 value, bytes memory data) public virtual {
        _mint(to, id, value, data);
    }
}