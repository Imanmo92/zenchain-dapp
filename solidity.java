// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract GM {
    uint public totalGMs;
    mapping(address => uint) public lastGM;
    event NewGM(address indexed user, uint timestamp);

    function sendGM() external {
        require(block.timestamp - lastGM[msg.sender] >= 1 days, "Wait 24h");
        lastGM[msg.sender] = block.timestamp;
        totalGMs++;
        emit NewGM(msg.sender, block.timestamp);
    }
}
