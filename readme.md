# Console Commander RTS

A real-time strategy game where you control your forces entirely through a command-line interface. Type commands to build units, construct buildings, gather resources, and defeat enemy CPU cores in this retro terminal-styled RTS experience.

## Overview

**Console Commander RTS** is a browser-based real-time strategy game with a unique twist: all gameplay is controlled through typed commands in a terminal-style interface. You play as a CPU defending against VIRUS enemies, managing resources, building units, and engaging in tactical combat.

## Gameplay

### Objective
- **Victory**: Destroy all enemy VIRUS cores (bases)
- **Defeat**: Your CPU core reaches 0 HP

### Resources

The game features two primary resources:

- **Bits** (yellow): Primary currency for most units and buildings
- **Data** (green): Secondary resource required for advanced units and structures

Resources are gathered by **Workers** from resource nodes scattered across the map. Each worker can carry 15 units of a resource type per trip.

### Units

#### Worker
- **Cost**: 50 Bits
- **Purpose**: Gathers resources (Bits or Data) from resource nodes
- **HP**: 20
- **Speed**: 1.2
- **Shield**: Yes (reduces damage by 90%)
- **Behavior**: Automatically gathers resources when assigned. Returns to base to deposit resources.

#### Soldier
- **Cost**: 60 Bits + 30 Data
- **Requirement**: Must have a **Compiler** building
- **Purpose**: Combat unit that attacks enemies
- **HP**: 50
- **Speed**: 1.5
- **Range**: 80 pixels
- **Attack Cooldown**: 800ms
- **Damage**: 10 per shot
- **Shield**: Yes (reduces damage by 90%)

### Buildings

#### Compiler
- **Cost**: 120 Bits + 80 Data
- **Purpose**: Required to produce Soldiers
- **HP**: 200
- **Shield**: Yes (reduces damage by 90%)
- **Special**: Soldiers spawn from Compilers, not from the base

#### Turret
- **Cost**: 150 Bits + 50 Data
- **Purpose**: Automated defense that attacks nearby enemies
- **HP**: 200
- **Range**: 150 pixels
- **Attack Cooldown**: 1000ms
- **Damage**: 10 per shot
- **Shield**: Yes (reduces damage by 90%)

#### Solar Panel
- **Cost**: 100 Bits + 100 Data
- **Purpose**: Generates passive income
- **HP**: 200
- **Production**: +5 Bits every 5 seconds
- **Shield**: Yes (reduces damage by 90%)

### Bases

#### CPU Core (Player Base)
- **HP**: 1000
- **Shield**: Yes (reduces damage by 90%)
- **Starting Resources**: 200 Bits, 0 Data
- **Location**: Center of the map

#### VIRUS Core (Enemy Base)
- **HP**: 1500
- **Shield**: Yes (reduces damage by 90%)
- **Starting Resources**: 200 Bits, 0 Data
- **AI Controlled**: Enemies automatically manage their economy and military

## Commands

All commands are typed in lowercase in the command input at the bottom of the screen.

### Unit Commands

- `worker` - Build a Worker unit (costs 50 Bits)
- `soldier` - Build a Soldier unit (costs 60 Bits + 30 Data, requires Compiler)

### Building Commands

- `build compiler` - Construct a Compiler (costs 120 Bits + 80 Data)
- `build turret` - Construct a Turret (costs 150 Bits + 50 Data)
- `build solar` - Construct a Solar Panel (costs 100 Bits + 100 Data)

### Resource Management

- `bits` - Assign all idle Workers to gather Bits
- `data` - Assign all idle Workers to gather Data

### Combat Commands

- `attack` - All Soldiers attack nearest enemy targets
- `assault` - All Soldiers prioritize enemy cores (bases) and charge them
- `attack <target>` - Soldiers target specific enemy types:
  - `attack worker` / `attack workers` - Target enemy workers
  - `attack soldier` / `attack soldiers` - Target enemy soldiers
  - `attack turret` / `attack turrets` - Target enemy turrets
  - `attack core` / `attack cores` / `attack base` - Target enemy cores
  - `attack <name>` - Target a specific unit/building by name
- `retreat` - All units return to base

### Hacking & Defense

- `hack <name>` - Breaks the shield of an enemy unit, building, or core
  - Shields reduce damage by 90%, so hacking is crucial for effective attacks
  - Works on any enemy entity by name
- `cure <name>` - Restores the shield of a friendly unit, building, or core
  - Only works on your own units/buildings

### Game Flow

- `next` - After a battle ends (victory or defeat), type `next` to start a new game

## Game Mechanics

### Shields
- All units, buildings, and cores start with shields active
- Shields reduce incoming damage by **90%** (damage is multiplied by 0.1)
- Shields can be broken with the `hack` command
- Broken shields can be restored with the `cure` command (friendly units only)
- Visual indicator: Shielded units/buildings have a colored outline (cyan for player, red for enemies)

### Resource Gathering
- Workers automatically find and gather from the nearest resource node of their assigned type
- Each gather action takes 1 second (cooldown)
- Workers carry 15 units per trip
- Resources are deposited when the worker reaches the base
- Resource nodes contain 500 units each
- Nodes are consumed when depleted

### Combat System
- Soldiers and Turrets fire projectiles at targets
- Projectiles deal 10 damage on impact
- Units automatically acquire new targets if their current target is destroyed
- Attack mode: Soldiers find nearest enemy
- Assault mode: Soldiers prioritize enemy cores

### Naming System
- All units, buildings, and bases are given unique names from a word list
- Names are displayed above entities
- Use names when targeting specific units with `attack <name>` or `hack <name>`

### Difficulty System
- Difficulty starts at 2.5 and is stored in browser localStorage
- **Victory**: Difficulty increases by 0.5
- **Defeat**: Difficulty decreases by 0.5 (minimum 1.0)
- Higher difficulty:
  - More enemy bases (1 at diff ≤5, 2 at diff >5, 3 at diff >10, 4 at diff >15)
  - Faster enemy command execution (higher CPS - characters per second)
  - More aggressive AI behavior

### Enemy AI
- Enemies type commands character-by-character (visible above their base)
- AI prioritizes:
  1. Building Workers (up to 6)
  2. Building Compiler (required for soldiers)
  3. Building Turrets (defense)
  4. Building Soldiers (when compiler exists)
  5. Hacking player units/buildings
  6. Attacking when army is large enough
- Enemy typing speed scales with difficulty
- Higher difficulty enemies have different colors (red → orange → yellow)

## Visual Interface

### HUD (Heads-Up Display)
Top-left corner displays:
- **CPU INTEGRITY**: Your base HP percentage
- **DIFFICULTY**: Current difficulty level
- **BITS**: Current Bits resource count
- **DATA**: Current Data resource count
- **UNITS**: Number of units you control

### Command Reference Panel
Top-right corner shows available commands with costs and requirements.

### Log Console
Bottom panel displays:
- System messages (yellow)
- Success messages (green)
- Error messages (red)
- Command confirmations
- Game events

### Visual Effects
- **CRT Monitor Effect**: Scanlines and flicker for retro aesthetic
- **Particles**: Visual feedback for resource gathering, damage, explosions
- **Shield Indicators**: Colored outlines around shielded entities
- **Health Bars**: Displayed on damaged buildings and bases
- **Typing Animation**: Enemy commands appear as they type

## Strategy Tips

1. **Early Game**: Build 3-4 Workers and assign them to gather Bits. Build a Compiler early to unlock Soldiers.

2. **Economy**: Balance Bits and Data gathering. Data is needed for Soldiers, Compilers, and advanced buildings.

3. **Shields**: Always hack enemy shields before attacking. A shielded enemy takes 10x less damage!

4. **Defense**: Build Turrets near your base to defend against enemy attacks.

5. **Solar Panels**: Consider building Solar Panels for passive income, but they're expensive early game.

6. **Target Priority**: Use `attack core` to focus fire on enemy bases, or `attack worker` to cripple enemy economy.

7. **Cure Your Units**: If your units lose shields, use `cure <name>` to restore them.

8. **Scouting**: Pay attention to unit names - they help you identify and target specific threats.

9. **Timing**: The AI types commands slowly at lower difficulties. Use this window to build up your economy.

10. **Resource Management**: Don't let Workers sit idle. Use `bits` or `data` commands to keep them productive.

## Technical Details

- **Platform**: Browser-based (HTML5 Canvas)
- **Dependencies**: Tailwind CSS (via CDN), VT323 font (via Google Fonts)
- **Storage**: Uses localStorage to persist difficulty between sessions
- **Rendering**: Canvas-based 2D graphics with particle effects
- **Game Loop**: RequestAnimationFrame-based update cycle

## Controls

- **Input**: Type commands in the text input at the bottom
- **Submit**: Press Enter to execute commands
- **Auto-focus**: Input field is automatically focused when page loads

## Victory & Defeat

- **Victory**: All enemy cores are destroyed
- **Defeat**: Your CPU core reaches 0 HP
- After battle ends, type `next` to start a new game with adjusted difficulty

## Game Status Messages

- Yellow messages: System notifications
- Green messages: Success confirmations
- Red messages: Errors or combat alerts

---

**Enjoy commanding your forces through the terminal!** Type fast, think strategically, and conquer the VIRUS cores!
