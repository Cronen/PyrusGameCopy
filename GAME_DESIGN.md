## Concept
A browser-based game where the player travels
between cities using money earned by answering
quiz questions. The game will default to play against an computer controlled enemy. The game is turn-based
Up to 3 human players can play locally on the same device, taking turns. A computer player always takes part as well, so a game has 2 to 4 players.

## Core Gameplay Loop
1. The player starts in a city with 1 hint related to another city where a treasure is located. Each player gets they own treasure to find but start at the same location
2. The player decides to either travel, buy a hint,earn money or look for the treasure
    1. For earning money, the player answers general quiz questions
    2. For traveling, the player chooses a destination, connected to the current city and pays an amount to travel there
    3. Buying a hint gives the player another hint towards the city the treasure is in
    4. The player tries to find the treasure. If they are right, they get the treasure, otherwise they have wasted their turn
3. The player can review their hints and the map
4. The player ends their turn, and the next players or computer starts their turn.

## Main Systems
- Interactive world map (The map should be of Denmark)
- City selection
- Quiz system
- Money and rewards
- Travel system