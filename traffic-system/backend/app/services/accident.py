previous = {}

def detect_accident(lanes):

    accident_lane = None

    for lane, data in lanes.items():
        current = data["vehicle_count"]

        if lane in previous:
            if current > previous[lane] + 15:
                accident_lane = lane

        previous[lane] = current

    return accident_lane