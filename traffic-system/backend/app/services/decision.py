def optimize_traffic(lanes, accident_lane):

    if accident_lane:
        return {
            "green_signal": accident_lane,
            "mode": "EMERGENCY",
            "message": f"🚨 Accident in {accident_lane} - Priority Given"
        }

    # Normal condition
    sorted_lanes = sorted(
        lanes.items(),
        key=lambda x: x[1]["vehicle_count"],
        reverse=True
    )

    return {
        "green_signal": sorted_lanes[0][0],
        "priority_order": [lane[0] for lane in sorted_lanes],
        "mode": "NORMAL"
    }