
# Guess the Player — GTP Ultimate 14.2

A browser-based football trivia game where players identify footballers from their club career histories.

## Team 4 Members
- Bimal Sunar
- Rohan Gurung
- Aanand Shrestha
- Pradeep Dhakal
- Saroj Bhandari
- Kapil Bogati

## Run the project
1. Extract the ZIP and open the folder in VS Code.
2. Open index.html in a modern browser, or use VS Code Live Server. No build step is required.
3. standalone.html is the original all-in-one 14.2 release, also playable directly.

## Source files
- index.html: page structure, menus, game screens and private room interface.
- style.css: layout, responsive styling, colors and animations.
- script.js: player data, game rules, scoring, timers, hints, photo retrieval, offline export, private rooms and audio behavior.
- assets/audio/: original audio tracks extracted from the release.
- assets/embedded-assets.js: generated audio data and CSS used for self-contained offline export. If editing the audio or CSS, regenerate this file using python3 build_assets.py.
- standalone.html: unchanged original release for comparison and direct play.

## Features
Classic, Time Attack, Survival, local 1v1, Daily Challenge, difficulty selection, multiple-choice questions, local leaderboard, online photo retrieval, offline photo preparation, and private two-player rooms using PeerJS.

## Dependencies and limitations
HTML, CSS and vanilla JavaScript. Private rooms require internet access and PeerJS cloud signaling (PeerJS 1.5.5 from jsDelivr); online player photos use Wikimedia services. Offline photos must be prepared before use; missing photos use silhouettes. Browser autoplay may require a click. Background music plays in menus, not during matches or results. Audio files were supplied by the user; redistribution rights have not been verified. The original project live URL is https://cmpsc3943fa26.github.io/Team-4-/ (not necessarily this release).

## Presentation
HTML defines the interface; CSS controls appearance; JavaScript handles behavior and game state. Multiplayer uses peer-to-peer connections with the host controlling match progression. Local storage saves local leaderboard data. No custom backend or account system is included.


