from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.services.detector import process_videos
import random

app = FastAPI()

# Allow frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "Traffic AI Backend Running 🚀"}

@app.get("/traffic/live")
def get_traffic():
    data = process_videos()
    lanes = data["lanes"]

    # 🔥 SORT LANES BY VEHICLE COUNT (HIGH → LOW)
    sorted_lanes = sorted(
        lanes.items(),
        key=lambda x: x[1]["vehicle_count"],
        reverse=True
    )

    # 🔥 TAKE TOP 2 LANES
    top_lanes = [lane[0] for lane in sorted_lanes[:2]]

    # 🔥 RANDOMLY SELECT ONE (so it changes)
    green_lane = random.choice(top_lanes)

    return {
        "lanes": lanes,
        "decision": {
            "green_signal": green_lane,
            "priority_order": [lane[0] for lane in sorted_lanes]
        },
        "accident": data.get("accident")
    }