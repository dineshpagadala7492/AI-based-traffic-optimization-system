import random

def generate_lane_data():

    lanes = {}

    for i in range(4):
        lanes[f"Lane_{i+1}"] = {
            "vehicle_count": random.randint(10, 60),
            "avg_speed": random.randint(20, 80),
            "waiting_time": random.randint(10, 120)
        }

    return lanes