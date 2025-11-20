# AI Logic Documentation

This document describes the behavior and decision-making processes of the AI Commanders (both Enemy "VIRUS" and Friendly "ALLY") in Console Commander RTS.

## Overview

The AI operates on a 1-second tick cycle (`aiTimer = 1000ms`). On each tick, it evaluates its current state, projects the outcome of currently queued commands, and decides on the next best action.

The AI Commander mimics a human player by:
1.  **Queueing Commands**: Commands are added to a queue.
2.  **Typing Simulation**: Commands are "typed" character-by-character based on a `CPS` (Characters Per Second) stat, which scales with difficulty.
3.  **Execution**: Commands are executed only when typing is complete.

## Decision Priority Loop

The AI evaluates actions in the following order of priority. Once a command is queued (unless it's a high-priority interrupt), the AI typically waits for the queue to clear before adding more.

### 1. Emergency Defense (High Priority)
*   **Condition**: Base shield is DOWN (`baseShield === false`) AND an enemy unit is within **250px** range.
*   **Action**: Immediately queues `cure <baseName>` at the **front** of the queue.
*   **Note**: This overrides normal queue processing to ensure survival.

### 2. Opportunity Attack
*   **Condition**: 
    *   No attack is currently queued.
    *   Scanning all enemies reveals a target with **0 Soldiers** AND **0 Turrets**.
    *   AI has at least **3 Soldiers**.
*   **Action**: 
    *   Queues `assault`.
    *   If the target's base shield is up, immediately queues `hack <targetName>`.
*   **Goal**: Punish defenseless players or weakened enemies instantly.

### 3. Economy & Infrastructure
The AI maintains a baseline economy. It calculates "projected" resources (Current Resources - Cost of Queued Commands) to prevent over-queueing.

*   **Workers**: If projected workers < 6 AND resources allow -> Queue `worker`.
*   **Compiler**: If projected compilers < 1 AND resources allow -> Queue `build compiler`.
*   **Turret**: If projected turrets < 1 AND resources allow -> Queue `build turret`.
*   **Soldiers**: If a Compiler exists AND resources allow -> Queue `soldier`. (AI creates soldiers whenever it has excess economy).

### 4. Hacking (Harassment)
*   **Condition**: Random chance (`> 0.6`) per tick.
*   **Logic**: Finds a shielded enemy target (Unit or Building) within **250px** of base.
*   **Action**: Queues `hack <targetName>`.
*   **Constraint**: Checks if a hack for this target is already queued to avoid spam.

### 5. Standard Aggression
If no attack is queued, the AI checks its army size:

*   **Minor Attack**:
    *   **Condition**: Projected Soldiers >= 5 AND Random Chance > 0.8.
    *   **Action**: Checks for idle soldiers. If > 2 are idle, queues `attack`.
    *   **Follow-up**: If targeting a shielded base, queues `hack <baseName>`.
*   **Major Assault**:
    *   **Condition**: Projected Soldiers >= 10 AND Random Chance > 0.9.
    *   **Action**: Queues `assault`.
    *   **Follow-up**: If targeting a shielded base, queues `hack <baseName>`.

## Unit Behavior

AI units follow the same logic as player units, governed by their state.

### Soldiers
*   **Default State**: `DEFEND`.
*   **DEFEND State**:
    *   **Perimeter**: 200px around the Commander's base.
    *   **Behavior**: Automatically engages any enemy entering the perimeter.
    *   **Return**: Moves back to within 120px of base if no enemies are present.
*   **ATTACK / ASSAULT State**:
    *   **Targeting**: Uses a priority system:
        *   Enemy Soldier: +20 priority
        *   Shielded Target: -50 priority (Avoids wasting ammo on shields)
        *   Attacking Unit: +20 priority
        *   Attacking Core: +20 priority (Protects base)
        *   Range Penalties: -10 if out of range, -20 if far.
    *   **Behavior**: Moves to and engages the highest priority target.

### Workers
*   **State**: `GATHER`.
*   **Behavior**: 
    *   Automatically finds the nearest resource node.
    *   Enemy/Ally AI randomly chooses between 'bits' and 'data' if idle.
    *   returns to base to deposit resources.

## Ally Specifics
The Ally Commander (`team = 'player'`, `isAI = true`) shares most logic with Enemy AI (`team = 'enemy'`, `isAI = true`), with key differences in targeting:

*   **Target Identification**:
    *   **Enemy AI**: Targets `player` and `ally`.
    *   **Ally AI**: Targets `enemies`.
*   **Hacking/Attacking**:
    *   Ally will never hack the player's base.
    *   Ally prioritizes enemy Commanders for assaults.

## Difficulty Scaling
*   **Spawn**: `resetGame` spawns enemies based on a `difficultyScore`.
*   **Ally Impact**: If an Ally is present, the difficulty passed to the spawner is increased (+5.0) to compensate for the extra help.
*   **Enemy Count**: 
    *   Diff <= 5: 1 Enemy
    *   Diff > 5: 2 Enemies
    *   Diff > 10: 3 Enemies
    *   Diff > 15: 4 Enemies
*   **Speed**: Higher difficulty increases the `CPS` (typing speed) of enemy commanders, allowing them to build and react faster.

