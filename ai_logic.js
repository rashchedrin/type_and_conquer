(function (global) {
    'use strict';

    function ensureCommander(commander) {
        if (!commander) {
            throw new Error('Commander reference is required for AI logic.');
        }
    }

    function queueCommand(commander, command) {
        ensureCommander(commander);
        commander.commandQueue.push(command);
    }

    function processTyping(commander, deltaTime) {
        ensureCommander(commander);

        if (!commander.typingCurrent.text && commander.commandQueue.length > 0) {
            commander.typingCurrent.text = commander.commandQueue.shift();
            commander.typingCurrent.progress = 0;
        }

        if (commander.typingCurrent.text) {
            commander.typingCurrent.progress += deltaTime * (commander.cps / 1000);
            if (commander.typingCurrent.progress >= commander.typingCurrent.text.length) {
                commander.executeCommand(commander.typingCurrent.text);
                commander.typingCurrent.text = '';
                commander.typingCurrent.progress = 0;
            }
        }
    }

    function runAI(commander, deltaTime) {
        ensureCommander(commander);

        commander.aiTimer -= deltaTime;
        if (commander.aiTimer > 0) return;
        commander.aiTimer = 1000;

        if (!commander.baseShield) {
            let nearestEnemy = findNearestTarget(commander.base.x, commander.base.y, commander, 250);
            if (nearestEnemy) {
                let cureCmd = `cure ${commander.baseName}`;
                let alreadyQueued = commander.commandQueue.includes(cureCmd) || commander.typingCurrent.text === cureCmd;

                if (!alreadyQueued) {
                    commander.commandQueue.unshift(cureCmd);
                    return;
                }
            }
        }

        if (commander.commandQueue.length >= 2) return;

        let myEntities = entities.filter(e => e.owner === commander);
        let myBuildings = buildings.filter(b => b.owner === commander);
        let resourcesRemaining = nodes.length > 0;

        let projectedResources = { ...commander.resources };
        let projectedWorkers = myEntities.filter(e => e.type === 'worker').length;
        let projectedSoldiers = myEntities.filter(e => e.type === 'soldier').length;
        let projectedCompilers = myBuildings.filter(b => b.type === 'compiler').length;
        let projectedTurrets = myBuildings.filter(b => b.type === 'turret').length;

        commander.commandQueue.forEach(cmd => {
            if (cmd === 'worker') {
                projectedResources.compute -= CONFIG.costs.worker.compute;
                projectedWorkers++;
            } else if (cmd === 'soldier') {
                projectedResources.compute -= CONFIG.costs.soldier.compute;
                projectedResources.data -= CONFIG.costs.soldier.data;
                projectedSoldiers++;
            } else if (cmd === 'build compiler') {
                projectedResources.compute -= CONFIG.costs.compiler.compute;
                projectedResources.data -= CONFIG.costs.compiler.data;
                projectedCompilers++;
            } else if (cmd === 'build turret' || cmd.startsWith('build turret')) {
                projectedResources.compute -= CONFIG.costs.turret.compute;
                projectedResources.data -= CONFIG.costs.turret.data;
                projectedTurrets++;
            } else if (cmd === 'build solar') {
                projectedResources.compute -= CONFIG.costs.solar.compute;
                projectedResources.data -= CONFIG.costs.solar.data;
            }
        });

        if (projectedWorkers < 6 && projectedResources.compute >= CONFIG.costs.worker.compute) {
            if (!commander.isAI || resourcesRemaining) {
                queueCommand(commander, 'worker');
                return;
            }
        }

        let actualCompilers = myBuildings.filter(b => b.type === 'compiler');
        let hasFullHPCompiler = actualCompilers.some(b => b.hp >= b.maxHp);
        let hasTwoOrMoreCompilers = actualCompilers.length >= 2;

        if (projectedCompilers < 1 && !hasTwoOrMoreCompilers && !hasFullHPCompiler &&
            projectedResources.compute >= CONFIG.costs.compiler.compute && projectedResources.data >= CONFIG.costs.compiler.data) {
            queueCommand(commander, 'build compiler');
            return;
        }

        if (projectedTurrets < 1 && projectedResources.compute >= CONFIG.costs.turret.compute && projectedResources.data >= CONFIG.costs.turret.data) {
            queueCommand(commander, 'build turret');
            return;
        }

        if (projectedCompilers > 0 && projectedResources.compute >= CONFIG.costs.soldier.compute && projectedResources.data >= CONFIG.costs.soldier.data) {
            queueCommand(commander, 'soldier');
            return;
        }

        if (initialBitsTotal > 0) {
            let currentBitsTotal = nodes.filter(n => n.type === 'compute').reduce((sum, n) => sum + n.amount, 0);
            let bitsThreshold = initialBitsTotal * 0.12;

            if (currentBitsTotal < bitsThreshold &&
                projectedResources.compute >= CONFIG.costs.solar.compute &&
                projectedResources.data >= CONFIG.costs.solar.data) {
                queueCommand(commander, 'build solar');
                return;
            }
        }

        if (nodes.length === 0) {
            let workerToSell = myEntities.find(e => e.type === 'worker');
            if (workerToSell) {
                let sellCmd = `sell ${workerToSell.name}`;
                let alreadyQueued = commander.commandQueue.includes(sellCmd) || commander.typingCurrent.text === sellCmd;
                if (!alreadyQueued) {
                    queueCommand(commander, sellCmd);
                    return;
                }
            }
        }

        if (Math.random() > 0.6) {
            let target = findNearestTarget(commander.base.x, commander.base.y, commander, 250);
            if (target) {
                let tName = target.name || target.baseName;
                let tShield = target.shield || target.baseShield;

                let alreadyQueued = commander.commandQueue.some(cmd => cmd === `hack ${tName}`);

                if (tName && tShield && !alreadyQueued) {
                    queueCommand(commander, `hack ${tName}`);
                }
            }
        }

        let queuedAttack = commander.commandQueue.some(cmd => cmd === 'attack' || cmd === 'assault');
        if (!queuedAttack) {
            let potentialTargets = [];
            if (commander.team === 'enemy') {
                if (player.base.hp > 0) potentialTargets.push(player);
                if (ally && ally.base.hp > 0) potentialTargets.push(ally);
            } else {
                potentialTargets = enemies.filter(e => e.base.hp > 0);
            }

            for (let targetEnemy of potentialTargets) {
                let enemySoldiers = entities.filter(e => e.owner === targetEnemy && e.type === 'soldier').length;
                let enemyTurrets = buildings.filter(b => b.owner === targetEnemy && b.type === 'turret').length;

                if (enemySoldiers === 0 && enemyTurrets === 0) {
                    if (projectedSoldiers >= 3) {
                        queueCommand(commander, 'assault');
                        if (targetEnemy.baseShield) {
                            let hackCmd = `hack ${targetEnemy.baseName}`;
                            if (!commander.commandQueue.includes(hackCmd)) queueCommand(commander, hackCmd);
                        }
                        return;
                    }
                }
            }

            if (projectedSoldiers >= 5 && Math.random() > 0.8) {
                let idleSoldiers = myEntities.filter(e => e.type === 'soldier' && e.state === 'IDLE').length;
                if (idleSoldiers > 2) {
                    queueCommand(commander, 'attack');
                    let targetBase = null;
                    if (commander.team === 'enemy') {
                        targetBase = player;
                    } else {
                        let livingEnemies = enemies.filter(e => e.base.hp > 0);
                        if (livingEnemies.length > 0) targetBase = livingEnemies[Math.floor(Math.random() * livingEnemies.length)];
                    }

                    if (targetBase && targetBase.baseShield) {
                        let hackCmd = `hack ${targetBase.baseName}`;
                        if (!commander.commandQueue.includes(hackCmd)) queueCommand(commander, hackCmd);
                    }
                }
            }
            if (projectedSoldiers >= 10 && Math.random() > 0.9) {
                queueCommand(commander, 'assault');
                let targetBase = null;
                if (commander.team === 'enemy') {
                    targetBase = player;
                } else {
                    let livingEnemies = enemies.filter(e => e.base.hp > 0);
                    if (livingEnemies.length > 0) targetBase = livingEnemies[Math.floor(Math.random() * livingEnemies.length)];
                }

                if (targetBase && targetBase.baseShield) {
                    let hackCmd = `hack ${targetBase.baseName}`;
                    if (!commander.commandQueue.includes(hackCmd)) queueCommand(commander, hackCmd);
                }
            }
        }
    }

    global.AILogic = {
        run: runAI,
        queue: queueCommand,
        processTyping
    };
})(window);

