# Arcade After Hours — JavaScript Assignment 04

**Student:** Thirunavukkarasu Palaniappa  
**Course:** CSC 6370 — Web Programming (Graduate Track)  
**Semester:** Fall 2026  
**Assignment:** Homework 04

## Project links

- **CODD Part A — Number Guessing:** https://codd.cs.gsu.edu/~tpalaniappa1/Web/HW/hw4/index.html
- **CODD Part B — Memory Game:** https://codd.cs.gsu.edu/~tpalaniappa1/Web/HW/hw4/memory.html
- **GitHub repository:** https://github.com/thiruna31/hw-4-web-Thiru-.git

## Project overview

Arcade After Hours is an AI-assisted implementation reference for two interactive JavaScript games. The assignment requires student-authored logic, evidence, and explanation and prohibits submitting an AI-generated full solution as one's own work. Review, adapt, test, and follow the course AI-use policy before submitting.

## Project files

- `index.html` / `guess.js`: Guessing game, integer validation, clock, sound, 10-attempt default, and optional adaptive guesses across rounds.
- `memory.html` / `memory.js`: Picture-card matching, 8/10/12 pairs, timed preview, overtime, scoring, top-five ranking, persistent achievements, adaptive timing, image upload, and theme.
- `assets/*.svg`: Twelve locally stored animal picture tiles.
- `styles.css`: Responsive day/night design.
- `evidence/TESTING_AND_REFLECTION.md`: Testing and reflection worksheet. Record actual results only.

## Game rules

### Part A — Number Guessing Game

Guess an integer from 1 to 100 inclusive. Invalid numbers do not cost attempts; valid repeated guesses do. Solving the game or exhausting the guesses allows a fresh secret. The default limit is 10 attempts. Optional adaptive mode adjusts future round limits after repeated fast wins or losses, within 7–12 attempts.

### Part B — Memory Game

- Preview: Easy 3 seconds, Medium 5 seconds, Hard 8 seconds.
- Time limits: 8 pairs = 120 seconds; 10 pairs = 150 seconds; 12 pairs = 180 seconds.
- Matching pair: +10 points; failed match: −5 points; each full overtime second: −1 point.
- Select two cards and wait for mismatched cards to close. Finish all pairs and optionally enter a name. An empty name becomes Anonymous.
- The top-five leaderboard uses localStorage, with highest scores first and older entries winning ties.
- Optional adaptive timing is evaluated every three matched pairs: +5 seconds for a high mismatch rate or −3 seconds for consistently accurate matches.
- Achievements persist in localStorage.
- Custom pictures must consist of 8–12 image files, each no larger than 2 MB. Selected images are held in the browser tab and used for the next game only.

## Local testing

Open `index.html` and `memory.html` in a browser. If needed, serve the project directory locally using `python -m http.server 8000` and open `http://localhost:8000/index.html`. Verify game rules, validation, timers, scoring, persistence, image upload, adaptive modes, and responsive layout. Document actual observations in the testing and reflection worksheet.

## CODD deployment

The game files were uploaded to `~/public_html/Web/HW/hw4/` using the GSU CODD account `tpalaniappa1`. The upload completed successfully. The subsequent permission-setting command failed authentication; browser accessibility and game functionality have not been confirmed here.

To update the deployed game files from Windows Git Bash:

```bash
cd "/c/web pro/HW 4 Thiru"
ssh tpalaniappa1@codd.cs.gsu.edu "mkdir -p ~/public_html/Web/HW/hw4"
scp -r assets guess.js index.html memory.html memory.js styles.css tpalaniappa1@codd.cs.gsu.edu:~/public_html/Web/HW/hw4/
ssh tpalaniappa1@codd.cs.gsu.edu "chmod a+x ~/public_html ~/public_html/Web ~/public_html/Web/HW; chmod -R a+rX ~/public_html/Web/HW/hw4"
```

## Submission

Test both CODD pages before submission. Submit only the verified Part A URL in iCollege and link Part A from the Homework section of the course website. Attach evidence only if requested.

**Original deadline:** November 30, 2026, at 11:59 PM EST, unless iCollege states otherwise. Check iCollege for any extension or late-submission instructions.

## Limitations

Leaderboard and achievements are stored per browser and device and do not synchronize. Custom images are temporary. Timer state is not persisted through reloads. Adaptive difficulty uses a simple transparent heuristic, not machine learning.
