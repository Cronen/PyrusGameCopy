# Agreed Game Rules

This file records the game rules we have agreed on. It adds detail to `GAME_DESIGN.md`.
When a rule changes, update it here so this file always shows the current agreement.

## General
- The whole game is in **Danish**, including the UI, the quiz questions and the hints.
- **Players:** 1 to 3 human players, plus **always exactly one computer player**. That makes 2 to 4 players in total.
  - Every game has a computer player, even when several humans are playing.
  - **Names:** the name fields start empty, and each one shows a random Christmas name (e.g. Rudolf, Klaus, Carol) as a grey hint. A player who leaves the field empty gets that name. The default names all start with different letters. A dice button next to each field picks a new random name (one no other field shows) and empties the field.
- **Local only:** all human players share one device and take turns using it (no online play).

## Game Setup
- All players start in the same city.
- At the start of the game a **destination city** is picked. It is the same for all players, and everyone can see it from the start.
- Each player gets their own **treasure city**, and no two players have the same treasure city.
- A treasure city is never the starting city or the destination city.
- The treasure cities are **about equally far from the start**, counted in trips (cities travelled through): the first is picked at random, and the others are picked so that two players' treasures differ by **at most 5 trips**. If too few cities fit, the allowed difference grows a little. (Placeholder value, can be tuned in Phase 6.)
- Each player starts with one hint: a random fact about their treasure city (see Hints).

## Turns
- Players take turns: the human players in the order they were entered, then the computer last.
- On a turn a player takes **exactly one action**, and then the turn ends:
  - **Earn money** by answering quiz questions
  - **Travel** to a city connected to the current one
  - **Buy a hint** about the treasure city
  - **Search for the treasure** in the current city
- Players can look at their hints and the map at any time. This doesn't use up the action.

## Screens (PC first)
- The game is made for PC; every screen fills the whole browser window.
- **Christmas theme (look only):** red, deep green, gold and cream, with a festive font for headings and small gold stars. No snow. The story and texts are not themed (yet). The map's colours and routes are not affected, only the panels on top of it.
- **Intro cutscene:** when a game starts, the map zooms in on the start city ("Næste"), then on the destination city ("Start spillet"), and the first turn begins. Zooms are instant, with no animation.
- **Welcome popup:** on each human player's first turn, a popup shows the player's first hint.
- **City screen:** each human turn starts with a big banner showing the city the player is in, with a picture of the city, and the action buttons. Hints and the player overview open from small buttons.
- **Map:** the destination city is marked with a red ring and a flag. The map can be zoomed (mouse wheel or + / − buttons) and moved by dragging; "Hele kortet" shows the whole map again.
- **City names are hidden on the map.** Hovering the mouse over a city shows its name in a small label (and whether it is the player's city or the destination).
- **Travel map:** opened with "Rejs". Routes from the player's city are highlighted, and the cities they lead to get a pulsing ring. Only those cities can be clicked: that opens a popup with the city's name and the route (transport, turns and price); clicking "Rejs" travels. Other cities can't be clicked. "Tilbage" closes the map without using the turn.
- **Automatic turns** (the computer's, or a travelling player's) are shown on the map, zoomed in (instantly) on that player, with a card at the bottom middle saying what happened. The computer gets no text while it decides, only the result. Automatic turns are shown one after the other. The result of a turn (also the player's own trip) stays on screen for 3 seconds, so the walk (2.5 seconds) can finish, and the card has a "Spring over" button to continue at once, plus a slim progress bar (red with faint darker stripes, thin gold frame) that fills up from left to right; when it is full the game continues by itself. The computer's turn is played at once (no waiting); a travelling player's turn first shows "X er på vej til Y" for 1.5 seconds.
- **Moving on the map:** a player on a trip stands part of the way along the route line: a trip of N turns moves them 1/N of the line each turn (so a 1-turn trip crosses the whole line). Whenever a player moves (their own trip or an automatic turn), the stick figure walks along the line. After a player's own trip the map stays open for a moment with the result, so they can see the walk. A winning trip's walk and result are also shown before the winner screen. Stick figures are centred on their city or on the route line.
- **Quiz** takes over the whole screen.
- On the map, train and bus lines follow the real tracks and roads (approximately), ferry lines are wavy and stay at sea, and plane lines are straight. Colours: train black, bus yellow, ferry white (to stand out on the sea), plane purple (dashed).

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
- A player can only travel along a route from their current city.
- There are 4 transport types: **train, bus, ferry and plane**.
- Two cities are connected by **one route only**: the fastest way between them. If train and bus would be equally fast, the cheaper bus is used. (Train is faster but more expensive; bus is slower but cheaper.)
- **Plane** always takes **1 turn** but is expensive. Flights use real airports and real routes (all to and from København): Aalborg, Billund and Rønne.
- Every trip takes a number of **turns**. Longer trips take more turns.
  - Each route can have its turn count set by hand (for balance). If it isn't set, it is worked out from the route's length and transport type.
- The **price** of a trip depends on the route's length and transport type (plane has a fixed price).
- A route's **length** is measured along the line drawn on the map (through its via points), not as a straight line between the cities.
- Travelling uses up the turn. On a trip that takes more than 1 turn, the player's next turns are **skipped** until they arrive, with a short message like "Anna er på vej til Odense".
- A player who can't afford a trip can't take it; this doesn't use up the turn.

## Hints
- All hints are **facts about the treasure city**. They never name the city. They can be things like:
  - well-known sights or history (e.g. "H.C. Andersen blev født i denne by")
  - population (e.g. "Byen har over 100.000 indbyggere")
  - geography (e.g. "Byen ligger ud til Øresund")
- Each city has **4 to 7** hints.
- Each player starts with **1 random hint** from their treasure city.
- A player can buy **at most 3 more** hints, each a random one they don't have yet.
- Hints can't be bought once the player has found their treasure.
- Hints can't be bought in the **starting city**, and each player can buy **only one hint per city** (another player can still buy one there). This makes players travel instead of buying all their hints in one place. The button is then greyed out with the reason.
- Buying a hint uses up the turn. Not being able to afford one doesn't.
- The bought hint is shown in a popup ("Ny ledetråd"). Its "Fortsæt" button ends the turn.
- Looking for the treasure shows the result in a popup, and its "Fortsæt" button ends the turn. Not found: a plain popup ("Ingen skat her"). Found: a celebration popup ("Du fandt din skat!") with turning gold light rays, blinking Christmas lights, falling confetti and a gift that pops in. The computer's turns skip these popups.

## Searching for the Treasure
- A player searches in the city they are currently in.
- If it's the right city, they get the treasure. If not, the turn is wasted.

## Map
- A map of Denmark (Simplemaps.com, free for commercial use) with **72 cities** and the routes between them.
- Every city has **at least 2 connections**, so no city is a dead end.
- A few routes are simplified, because the real one uses a harbour or town that isn't on the map, or doesn't exist all year: the Skagen–Hirtshals bus, and the Aarhus–Kalundborg, Faaborg–Ærøskøbing, Odder–Tranebjerg and Rudkøbing–Nakskov ferries (the last one sails around the south tip of Langeland). Islands that only have one ferry in real life (e.g. Fanø, Læsø, Anholt) are left out.
- Cities are placed on the map from their real coordinates.
- It must be easy to add more cities and routes later.

## Computer Opponent
- **Simple**: it plays like a person and follows the same rules as everyone else.
- It secretly knows where its treasure is, but is slowed down:
  1. It always buys at least 1 hint. Whenever it wants a hint but can't buy one where it is (the starting city, or a city it already bought one in), it first travels to the cheapest city it can reach, preferring cities where it can still buy a hint.
  2. After that, each turn it decides at random whether it is "sure". If not, it buys another hint. If no hints are left, it is sure.
  3. When sure, it picks a city to search. Usually it's the right one, but sometimes it's a **wrong city 2 trips away** from the right one (1 trip away if no city fits). The start and destination cities are never picked. This can happen at most once per game.
  4. After a wrong search it buys 1 more hint (if any are left) and then goes to the right city.
  5. With the treasure, it travels to the destination.
- It always travels the fastest way (fewest turns) it can currently afford.
- Whenever it can't afford what it wants to do, it takes a quiz instead.
- It answers quiz questions correctly with a chance that drops by difficulty.
- Its turn is shown with a short "thinking" pause, followed by a message saying what it did.

## Still to Decide
- Starting money
- How much a correct quiz answer pays, and the size of the all-correct bonus
- Hint price
- Travel numbers: km per turn and price per km for each transport type, and the plane price
  - Travel times should be longer overall; the exact turn counts will be found by test-playing after more cities are added.
  - Planes stay at 1 turn. If land travel gets slower, planes are kept in check with a **higher price**, not more turns.
- Whether some routes need their turn count set by hand (e.g. Køge–Rønne ferry is 5 turns by default)
- How the destination city and starting city are chosen (random or fixed)
- Computer settings: chance of being sure after each hint, chance of a wrong guess, quiz accuracy per difficulty
