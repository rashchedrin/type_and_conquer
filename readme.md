Real time strategy where the only interface is command line. Commands are case sensitive.

# Quick start

## Units
- **Workers** (50c): `worker` or `three workers` (single word numerals up to 100 supported)
- **Soldiers** (60c/30d): Requires compiler. `soldier` or `five soldiers`

## Resources
- Workers mine `compute` (default) or `data` - assign with `compute`/`data`
- **Solar panels** (100c/100d): `build solar` - produces renewable compute (data is not renewable)

## Buildings
- **Compiler** (120c/80d): `build compiler` - required for soldiers
- **Turrets** (150c/50d): `build turret [angle o'clock]` - angle optional, very powerful

## Combat
- **Shields**: Absorb 90% damage. Hack enemies: `hack <name>`. Restore yours: `cure <Name>`
- **Commands**: `defend` (return to base), `assault` (attack enemy base), `attack [Name]` (target specific unit/base)
- Names are case sensitive. Units prioritize attacking: active attackers, nearby enemies, unshielded targets

## Economy
- **Sell**: `sell <Name>` - partial resource refund

## Battle progression
- `next` - proceed to next battle after victory/defeat
- Winning increases difficulty (more/faster enemies), losing decreases it

## Other commands
`pause`, `resume`, `save`, `load`
