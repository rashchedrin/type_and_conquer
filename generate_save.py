import json
import random
import time

def generate_symmetric_save():
    width = 1600
    height = 900
    mid_x = width / 2
    mid_y = height / 2
    
    # Cores
    # Player Core (Left)
    player_core_x = 200
    player_core_y = mid_y
    
    # Enemy Core (Right - Symmetric)
    enemy_core_x = width - player_core_x
    enemy_core_y = mid_y
    
    player_cmd = {
        "team": "player",
        "isAI": True,
        "baseName": "Blue-AI",
        "base": {
            "x": player_core_x,
            "y": player_core_y,
            "hp": 1000,
            "maxHp": 1000,
            "radius": 39
        },
        "baseShield": True,
        "resources": {"compute": 200, "data": 0},
        "cps": 3.0,
        "commandQueue": [],
        "typingCurrent": {"text": "", "progress": 0},
        "aiTimer": 0,
        "color": "#33ff33",
        "shieldFlashTimer": 0
    }
    
    enemy_cmd = {
        "team": "enemy",
        "isAI": True,
        "baseName": "Red-AI",
        "base": {
            "x": enemy_core_x,
            "y": enemy_core_y,
            "hp": 1000,
            "maxHp": 1000,
            "radius": 39
        },
        "baseShield": True,
        "resources": {"compute": 200, "data": 0},
        "cps": 3.0,
        "commandQueue": [],
        "typingCurrent": {"text": "", "progress": 0},
        "aiTimer": 0,
        "color": "#ff0000",
        "shieldFlashTimer": 0
    }
    
    # Resources
    nodes = []
    # Generate random nodes on left side and mirror
    # Avoid core overlap area (radius ~40 + buffer)
    
    num_pairs = 8
    for _ in range(num_pairs):
        # Random type
        rtype = "compute" if random.random() > 0.5 else "data"
        
        # Random pos on left half
        # Margin 50px from edges, up to mid_x - 50
        nx = random.uniform(50, mid_x - 100)
        ny = random.uniform(50, height - 50)
        
        # Check distance from player core
        dist = ((nx - player_core_x)**2 + (ny - player_core_y)**2)**0.5
        if dist < 150:
            # Simple retry logic or just shift
            nx += 200
            
        # Add Left Node
        nodes.append({
            "type": rtype,
            "x": nx,
            "y": ny,
            "amount": 500,
            "radius": 12
        })
        
        # Add Right Node (Mirror)
        nodes.append({
            "type": rtype,
            "x": width - nx,
            "y": ny,  # Mirroring vertically? No, usually symmetry is just horizontal flip for fairness
            "amount": 500,
            "radius": 12
        })
        
    initial_bits = sum(n["amount"] for n in nodes if n["type"] == "compute")
    
    # Battle Stats
    stats = {
        "startTime": int(time.time() * 1000),
        "commanders": [
            {
                "baseName": player_cmd["baseName"],
                "stats": {
                    "name": player_cmd["baseName"],
                    "team": "CPU",
                    "resourcesCollected": {"compute": 0, "data": 0},
                    "unitsCreated": 0,
                    "unitsDestroyed": 0,
                    "unitsLost": 0
                }
            },
            {
                "baseName": enemy_cmd["baseName"],
                "stats": {
                    "name": enemy_cmd["baseName"],
                    "team": "VIRUS",
                    "resourcesCollected": {"compute": 0, "data": 0},
                    "unitsCreated": 0,
                    "unitsDestroyed": 0,
                    "unitsLost": 0
                }
            }
        ]
    }
    
    save_data = {
        "version": 1,
        "timestamp": int(time.time() * 1000),
        "difficultyScore": 2.5,
        "gameStatus": "PLAYING",
        "gamePaused": False,
        "initialBitsTotal": initial_bits,
        "player": player_cmd,
        "ally": None,
        "enemies": [enemy_cmd],
        "entities": [],
        "buildings": [],
        "nodes": nodes,
        "battleStats": stats
    }
    
    with open('/home/arqwer/projects/type_and_conquer/type_and_conquer_symmetric_ai_battle.json', 'w') as f:
        json.dump(save_data, f, indent=2)

if __name__ == "__main__":
    generate_symmetric_save()

