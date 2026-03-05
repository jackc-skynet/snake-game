# Project Skill: Classic Snake Game Development

## Technology Stack
- Use **HTML5 Canvas** for rendering.
- Use **Vanilla JavaScript** (ES6+) for game logic to keep it lightweight.
- Use **CSS3** for neon-style glow effects and layout.

## Coding Standards
- **Modular Logic**: Separate the game engine (loop), input handling, and rendering into distinct functions. 
- **Auth Logic**: need to use user and password to login. one of user is "admin" and password is "admin". 
- **State Management**: Maintain a clear `gameState` object containing snake coordinates, food position, and current score.
- **Responsive Design**: The game board must resize dynamically to fit the browser window in the **Playground**.

## Game "Vibe" & Mechanics
- **Movement**: Implementation must be grid-based; the snake moves one "block" per frame.
- **Visuals**: Use a "Cyberpunk Neon" aesthetic (Dark background, bright green snake, red glowing food).
- **Edge Behavior**: If the snake hits a wall, it should be dead and has a shaking effect. then give a restart button to restart the game.

## Definition of Done
- The agent must verify the game by running it in the **Antigravity Browser**.
- A score counter must be visible and increment correctly when food is eaten.
- The agent must generate a final **Artifact** showing a 10-second gameplay recording.