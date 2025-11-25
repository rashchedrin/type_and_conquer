Real time strategy where the only interface is command line.

# Quick start.
You're controlling the battlefield by typing commands. Commands are case sensitive, so `three workers` will work, and `Three workers` won't.
## Make some workers
To spawn worker, type 
```
worker
```
To spawn three workers type
```
three workers
```
Single word numerals up to one hunderd are supported.
## Mine some compute and data
Workers mine compute or data. By default, newly spawned workers immediately start mining compute. To make workers mine data, type
```
data
```
To make them mine compute type
```
compute
```
Worker costs 50 compute. 
## Build defences
to build turret at angle 5 o'clock relative to your base type 
```
build turret 5
```
Specifying the angle is optional, location will be chosen at random if not specified. Turrets are OP as of now, so I advice to build them.
## Build offensice force
The only attacking units are soldiers. Soldiers are built by compiler, so first build a compiler by
```
build compiler
```
then you can build soldiers similarly as you build workers:
```
soldier
```
or with any written numerical
```
five soldiers
```
## Command your soldiers
There are 3 commands for it: `defend`, `assault`, and `attack`. `defend` means return to base and defend it. `assault` means attack enemy base. `attack` means attack enemy units or base. All units and buildings have names. You can specify what exactly to attack by typing
```
attack <Name>
```
for example
```
attack Dsa
```
As everything, names are case sensitive, so remember to use capital letters. Units have some logic on attacking priorities. They prefer attacking enemy units that are currently attacking, that are near, those units that have no shield.
## Hack enemy shields
By default all units and buildings are protected by shields, that absorb 90% of the damage. That's a lot. So you need to hack them if you want effective combat. To hack the shield of a unit type 
```
hack <name>
```
for example 
```
hack Dsa
```
## Restore your shields
Enemies will hack your shields too. To restore shield of a unit, type 
```
cure <Name>
```
## late stage economics
You can build solar pannels, they produce compute every few seconds. I recommend building them. To do it type 
```
build solar
```
This makes compute a renewable resource. However, building them costs not only compute but also data. And data isn't a renewable resource.
## sell things
You can sell anything you created by typing
```
sell <Name>
```
it will partially return the spent resources.

## After the battle is over by either victory or defeat, you can type
```
next
``` 
to go to the next battle.
Winning increases the difficulty. Losing reduces it. More difficulty means that you'll face more enemies, or enemies with faster typing speed.
## Other commands
`pause`, `resume`, `save`, `load`.