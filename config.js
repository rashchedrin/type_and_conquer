(function initializeConfig(global) {
    const CONFIG = {
        baseHp: 1000,
        enemyBaseHp: 1500,
        baseRadius: 39,
        costs: {
            worker: { compute: 50, data: 0 },
            soldier: { compute: 60, data: 30 },
            compiler: { compute: 120, data: 80 },
            turret: { compute: 150, data: 50 },
            solar: { compute: 100, data: 100 }
        },
        gatherRate: 15,
        units: {
            worker: {
                radius: 6,
                hp: 20,
                speed: 1.2,
                range: 5,
                gatherCooldown: 1000
            },
            soldier: {
                radius: 6,
                hp: 50,
                speed: 1.5,
                range: 80,
                attackCooldown: 800
            },
            defendRange: 200,
            returnRange: 120
        },
        buildings: {
            radius: 12,
            hp: 200,
            turret: {
                cooldown: 50,
                range: 150
            },
            solar: {
                cooldown: 5000,
                increase: 10
            }
        },
        projectile: {
            speed: 6,
            damage: 10
        },
        shield: {
            damageReduction: 0.1,
            flashTimer: 10
        },
        colors: {
            player: {
                base: '#33ff33',
                worker: '#33ffff',
                soldier: '#ff33ff',
                compiler: '#ffffff',
                turret: '#cccc33',
                solar: '#3399cc',
                projectile: '#f0f'
            },
            ally: {
                base: '#33ffff',
                worker: '#00ccff',
                soldier: '#0099ff',
                compiler: '#ffffff',
                turret: '#00aaff',
                solar: '#3399cc',
                projectile: '#0ff'
            },
            enemy: {
                base: '#ff0000',
                worker: '#ff9900',
                soldier: '#ff3333',
                compiler: '#aaaaaa',
                turret: '#cc3300',
                solar: '#993300',
                projectile: '#f00'
            },
            compute: '#ffff33',
            data: '#33cc33',
            bg: '#111'
        }
    };

    global.CONFIG = CONFIG;
})(window);

