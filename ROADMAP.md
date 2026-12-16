# Roadmap

We build the game in small steps. Each phase should end with something playable that we can try out before moving on.
The rules themselves are in `DECISIONS.md`. When a phase settles an open question, update that file too.

Status: `[ ]` not started · `[~]` in progress · `[x]` done

---

## Phase 0 – Project Setup
**Goal:** An empty Vue app that runs in the browser.

- [x] Create a Vue project (Vite)
- [x] Set up a basic folder structure (components, game logic, data)
- [x] Set up git

**Done when:** `npm run dev` shows a start page.

---

## Phase 1 – Minimal Playable Game (single player)
**Goal:** The core game with as little as possible: travel, search and deliver.

- [x] A small test map with about 5–6 cities, shown as a simple list or plain boxes (no real map yet)
- [x] Game setup: start city, destination city and treasure city, following the rules in `DECISIONS.md`
- [x] A fixed amount of starting money (placeholder value)
- [x] Travel to a connected city for a flat placeholder price
- [x] Search for the treasure in the current city
- [x] One starting hint, written by hand
- [x] Win by arriving at the destination city with the treasure
- [x] One action per turn and a turn counter

**Done when:** One player can play a full game from start to win.

---

## Phase 2 – Quiz System
**Goal:** Players can earn money.

- [x] A small set of Danish questions for each difficulty level (easy, medium, hard, very hard)
- [x] An "earn money" round: 3 easy, 3 medium, 3 hard and 1 very hard, which stops at the first wrong answer
- [x] Money for each correct answer, and a bonus for getting all 10 right (placeholder values)
- [x] Questions are kept in a data file so it's easy to add more

**Done when:** You can earn money from the quiz and spend it on travel.

---

## Phase 3 – Hints
**Goal:** The full hint system.

- [x] Hints about facts for each city (written by hand in the data)
- [x] Starting hint: a random fact about the treasure city
- [x] Rework: 4–7 facts per city, at most 3 bought hints, no direction hint
- [x] A "buy hint" action (placeholder price)
- [x] A view where the player can read all their hints

**Done when:** You can find the treasure by working through the hints.

---

## Phase 4 – Computer Opponent
**Goal:** Play against the computer.

- [x] 1–3 human players plus one computer player (always), taking turns on the same device
- [x] A setup screen to choose the number of human players
- [x] Each player gets their own treasure city (no two the same)
- [x] A simple computer opponent that picks reasonable actions with some randomness
- [x] The computer answers quiz questions correctly only some of the time
- [x] Show what the computer did on its turn

**Done when:** A full game with 1–3 humans and the computer works, from start to winner.

---

## Phase 5 – Map of Denmark
**Goal:** Replace the test map with the real one.

- [x] Decide on the list of about 30 cities and how they connect
- [x] Give each route a transport type (train, bus, ferry, plane); one route per pair of cities (the fastest)
- [x] Travel price based on route length (along the drawn line) and transport type
- [x] Travel time: longer trips take more turns (plane always 1 turn); turns can be set per route
- [x] Facts (hints) for all 30 cities
- [x] An interactive map of Denmark showing cities, routes and all players
- [x] Choose a destination by clicking on the map
- [x] Make sure it's easy to add more cities later

### UI overhaul (PC first)
- [x] Every screen is full screen
- [x] City screen at the start of each turn: big banner with the city name and a picture (placeholder until pictures are added), and the actions
- [x] Travel map: city names hidden but shown on hover; only highlighted (reachable) cities can be clicked, opening a popup with the route (turns and price) and a Rejs button
- [x] Routes follow roads and train tracks (hand-placed waypoints); ferries are wavy lines at sea; planes are straight
- [x] Automatic turns (computer, travelling players) are shown on the map with player markers
- [x] Quiz takes over the whole screen (styling later)
- [x] Map: zoom (mouse wheel or buttons) and drag to move
- [x] Intro cutscene: the map zooms in on the start city, then on the destination (instant zooms)
- [x] Welcome popup on each player's first turn with their first hint
- [x] Destination city marked on the map
- [x] Map texture: land with a fine grain, coast shadow, light-blue shallow water and a blue sea gradient (SVG filters, no image files)
- [x] Stick figures walk along the route line (own trips and automatic turns); on a trip they stand part of the way along it
- [x] Christmas look: red, green, gold and cream colours, festive heading font, gold-framed cards (no snow)
- [ ] City pictures for all 30 cities

**Done when:** The whole game is played on the Denmark map.

---

## Phase 6 – Balancing and Content
**Goal:** Make the game fun and fair.

- [ ] Settle the starting money, quiz rewards, bonus, hint price and travel prices
- [~] Add more quiz questions (315 so far, mostly Denmark and school subjects)
- [ ] Add more city facts for hints
- [ ] Test-play and adjust

**Done when:** All the placeholder numbers are gone and `DECISIONS.md` has no open items left.

---

## Phase 7 – Polish
**Goal:** A finished feel.

- [ ] Start screen and end screen
- [ ] Better visuals and animations (e.g. players moving along routes)
- [ ] Sound (optional)
- [ ] Ideas we come up with along the way

---

## Ideas for Later
Ideas that aren't part of the plan yet go here.

- Grow the map to about 100 cities (then tune travel times by test-playing)
