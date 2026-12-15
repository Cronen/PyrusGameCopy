# Agreed Game Rules

This file records the game rules we have agreed on. It adds detail to `GAME_DESIGN.md`.
When a rule changes, update it here so this file always shows the current agreement.

## General
- The whole game is in **Danish**, including the UI, the quiz questions and the hints.
- **Players:** 1 to 3 human players, plus **always exactly one computer player**. That makes 2 to 4 players in total.
  - Every game has a computer player, even when several humans are playing.
- **Local only:** all human players share one device and take turns using it (no online play).

## Game Setup
- All players start in the same city.
- At the start of the game a **destination city** is picked. It is the same for all players, and everyone can see it from the start.
- Each player gets their own **treasure city**, and no two players have the same treasure city.
- A treasure city is never the starting city or the destination city.
- Each player starts with one hint: a random fact about their treasure city (see Hints).

## Turns
- Players take turns: the human players in the order they were entered, then the computer last.
- On a turn a player takes **exactly one action**, and then the turn ends:
  - **Earn money** by answering quiz questions
  - **Travel** to a city connected to the current one
  - **Buy a hint** about the treasure city
  - **Search for the treasure** in the current city
- Players can look at their hints and the map at any time. This doesn't use up the action.

## What Players Can See
- Nothing is hidden between turns on the shared device. A player's hints only help with their own treasure, so they are useless to the others.
- Everyone can see each player's current city and whether they have found their treasure.
- A player's money is only shown during their own turn.

## Winning
- A player has to find their treasure first and then bring it to the destination city.
- The first player to **arrive at the destination city with their treasure** wins right away. Delivering it is not a separate action.

## Quiz (Earning Money)
- Questions get harder through the round:
  - 3 easy
  - 3 medium
  - 3 hard
  - 1 very hard
- That makes a maximum of 10 questions per turn.
- Each question is **multiple choice with 4 options**.
- The player keeps answering until they give a wrong answer or finish all 10. There is no way to stop early.
- Every correct answer earns the **same amount**, whatever the difficulty. A wrong answer ends the round, but the player **keeps** what they have earned so far.
- Answering all 10 correctly gives a small bonus.
- Questions aren't repeated in a game until every question in that difficulty level has been used. All players share the same pool of questions.

## Travel
- A player can only travel to cities connected to their current city.
- The price of a trip depends on its **distance** and its **transport type** (e.g. train, ferry, bridge).

## Hints
- All hints are **facts about the treasure city**. They never name the city. They can be things like:
  - well-known sights or history (e.g. "H.C. Andersen blev født i denne by")
  - population (e.g. "Byen har over 100.000 indbyggere")
  - geography (e.g. "Byen ligger ud til Øresund")
- Each city has **4 to 7** hints.
- Each player starts with **1 random hint** from their treasure city.
- A player can buy **at most 3 more** hints, each a random one they don't have yet.
- Hints can't be bought once the player has found their treasure.
- Buying a hint uses up the turn. Not being able to afford one doesn't.

## Searching for the Treasure
- A player searches in the city they are currently in.
- If it's the right city, they get the treasure. If not, the turn is wasted.

## Map
- A map of Denmark with about **30 cities and towns** to start with.
- It must be easy to add more cities and connections later.

## Computer Opponent
- **Simple**: it plays like a person and follows the same rules as everyone else.
- It secretly knows where its treasure is, but is slowed down:
  1. It always buys at least 1 hint.
  2. After that, each turn it decides at random whether it is "sure". If not, it buys another hint. If no hints are left, it is sure.
  3. When sure, it picks a city to search. Usually it's the right one, but sometimes it's a **wrong city 2 trips away** from the right one (1 trip away if no city fits). The start and destination cities are never picked. This can happen at most once per game.
  4. After a wrong search it buys 1 more hint (if any are left) and then goes to the right city.
  5. With the treasure, it travels to the destination by the shortest route.
- Whenever it can't afford what it wants to do, it takes a quiz instead.
- It answers quiz questions correctly with a chance that drops by difficulty.
- Its turn is shown with a short "thinking" pause, followed by a message saying what it did.

## Still to Decide
- Starting money
- How much a correct quiz answer pays, and the size of the all-correct bonus
- Hint price
- Exact formula for travel prices (distance × transport type)
- The list of cities and their connections
- How the destination city and starting city are chosen (random or fixed)
- Computer settings: chance of being sure after each hint, chance of a wrong guess, quiz accuracy per difficulty
