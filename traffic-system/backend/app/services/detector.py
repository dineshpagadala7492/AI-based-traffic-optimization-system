from ultralytics import YOLO
import cv2
import random

# Load YOLO model
model = YOLO("yolov8n.pt")

# Vehicle classes
VEHICLE_CLASSES = ["car", "bus", "truck", "motorbike"]

def process_videos():
    lanes = {}

    for i in range(1, 5):
        cap = cv2.VideoCapture(f"app/videos/lane{i}.mp4")

        vehicle_count = 0
        frame_count = 0

        # ✅ STRICTLY 5 FRAMES
        while frame_count < 5:
            ret, frame = cap.read()
            if not ret:
                break

            # YOLO detection
            results = model(frame, imgsz=320, verbose=False)

            for r in results:
                for box in r.boxes:
                    cls_id = int(box.cls[0])
                    label = model.names[cls_id]

                    if label in VEHICLE_CLASSES:
                        vehicle_count += 1

            frame_count += 1

        cap.release()

        # ✅ Normalize (avoid huge numbers)
        vehicle_count = max(5, vehicle_count // 2)

        # ✅ Small variation (so UI changes but still realistic)
        vehicle_count = int(vehicle_count * random.uniform(0.9, 1.1))

        lanes[f"Lane_{i}"] = {
            "vehicle_count": vehicle_count,
            "avg_speed": random.randint(35, 65),
            "waiting_time": random.randint(20, 80)
        }

        print(f"✅ Lane {i}: {vehicle_count} vehicles")

    # 🚨 Optional accident simulation
    accident = random.choice([None, "Lane_1", "Lane_2", "Lane_3", "Lane_4"])

    return {
        "lanes": lanes,
        "accident": accident
    }