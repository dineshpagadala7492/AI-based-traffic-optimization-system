import random

def detect_vehicles():

    lanes = {}

    for i in range(4):
        lanes[f"Lane_{i+1}"] = random.randint(5, 50)

    return lanes