// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title Leaderboard
 * @dev A simple leaderboard contract to store the high score for each player.
 */
contract Leaderboard is Ownable {
    mapping(address => uint256) public highScores;

    event HighScoreSet(address indexed player, uint256 score);
    event HighScoreForced(address indexed player, uint256 score);

    constructor(address initialOwner) Ownable(initialOwner) {}

    /**
     * @dev Sets the high score for a player.
     * The caller of this function must be the owner of the contract (our backend server).
     * This function will only update the score if the new score is higher than the previous one.
     * @param player The address of the player.
     * @param score The new score.
     */
    function setHighScore(address player, uint256 score) public onlyOwner {
        require(score > highScores[player], "New score must be higher");
        highScores[player] = score;
        emit HighScoreSet(player, score);
    }

    /**
     * @dev Forcefully sets the high score for a player.
     * The caller of this function must be the owner of the contract (our backend server).
     * This function will update the score regardless of the previous one.
     * @param player The address of the player.
     * @param score The new score.
     */
    function forceSetHighScore(address player, uint256 score) public onlyOwner {
        highScores[player] = score;
        emit HighScoreForced(player, score);
    }
}
