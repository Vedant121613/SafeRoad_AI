from flask import Flask, Response
from flask_cors import CORS
from ultralytics import YOLO
import cv2

app = Flask(__name__)
CORS(app)

# ----------------------------
# Load models
# ----------------------------
traffic_model = YOLO("E:\\SmartTraffic\\flask_backend\\video\\Trained_On_Aug_Data.pt")
violation_model = YOLO("E:\\SmartTraffic\\flask_backend\\video\\best.pt")

# ----------------------------
# Video paths
# ----------------------------
VIDEO_1 = "E:\\SmartTraffic\\flask_backend\\video\\video1.mp4"
VIDEO_2 = "E:\\SmartTraffic\\flask_backend\\video\\video2.mp4"
VIDEO_3 = "E:\\SmartTraffic\\flask_backend\\video\\video1.mp4"
VIDEO_4 = "E:\\SmartTraffic\\flask_backend\\video\\video1.mp4"

# ----------------------------
# Violation model configs
# ----------------------------
label_map = {0: "NumberPlate", 1: "No Helmet", 2: "Helmet", 3: "Helmet", 4: "Rider"}
class_colors = {
    "NumberPlate": (0, 255, 255),
    "No Helmet": (0, 0, 255),
    "Helmet": (0, 255, 0),
    "Rider": (255, 0, 0)
}

# ----------------------------
# Frame generator helper
# ----------------------------
def generate_frames(cap, model, violation=False):
    while True:
        ret, frame = cap.read()
        if not ret:
            cap.set(cv2.CAP_PROP_POS_FRAMES, 0)
            continue

        results = model(frame, conf=0.4)
        annotated_frame = frame.copy()

        if violation:
            # Draw bounding boxes for violation model
            result = results[0]
            for box in result.boxes:
                cls_id = int(box.cls[0])
                conf = float(box.conf[0])
                coords = box.xyxy[0].tolist()
                x1, y1, x2, y2 = map(int, coords)

                class_name = label_map.get(cls_id, f"Class_{cls_id}")
                label_text = f"{class_name} {conf:.2f}"
                color = class_colors.get(class_name, (0, 255, 0))

                # Draw box and label
                cv2.rectangle(annotated_frame, (x1, y1), (x2, y2), color, 2)
                (tw, th), _ = cv2.getTextSize(label_text, cv2.FONT_HERSHEY_DUPLEX, 0.5, 1)
                cv2.rectangle(annotated_frame, (x1, y1 - th - 6), (x1 + tw, y1), color, -1)
                cv2.putText(annotated_frame, label_text, (x1, y1 - 4),
                            cv2.FONT_HERSHEY_DUPLEX, 0.5, (255, 255, 255), 1, cv2.LINE_AA)
        else:
            # Traffic model: use YOLO plot
            annotated_frame = results[0].plot()

        # Optional: resize for display
        annotated_frame = cv2.resize(annotated_frame, (800, 600))

        ret, buffer = cv2.imencode('.jpg', annotated_frame)
        frame_bytes = buffer.tobytes()

        yield (
            b'--frame\r\n'
            b'Content-Type: image/jpeg\r\n\r\n' + frame_bytes + b'\r\n'
        )

# ----------------------------
# Traffic endpoints
# ----------------------------
@app.route("/video1")
def video1():
    cap = cv2.VideoCapture(VIDEO_1)
    return Response(generate_frames(cap, traffic_model),
                    mimetype="multipart/x-mixed-replace; boundary=frame")

@app.route("/video2")
def video2():
    cap = cv2.VideoCapture(VIDEO_2)
    return Response(generate_frames(cap, traffic_model),
                    mimetype="multipart/x-mixed-replace; boundary=frame")

@app.route("/video3")
def video3():
    cap = cv2.VideoCapture(VIDEO_3)
    return Response(generate_frames(cap, traffic_model),
                    mimetype="multipart/x-mixed-replace; boundary=frame")

@app.route("/video4")
def video4():
    cap = cv2.VideoCapture(VIDEO_4)
    return Response(generate_frames(cap, traffic_model),
                    mimetype="multipart/x-mixed-replace; boundary=frame")

# ----------------------------
# Violation endpoints
# ----------------------------
@app.route("/video1_violation")
def video1_violation():
    cap = cv2.VideoCapture(VIDEO_1)
    return Response(generate_frames(cap, violation_model, violation=True),
                    mimetype="multipart/x-mixed-replace; boundary=frame")

@app.route("/video2_violation")
def video2_violation():
    cap = cv2.VideoCapture(VIDEO_2)
    return Response(generate_frames(cap, violation_model, violation=True),
                    mimetype="multipart/x-mixed-replace; boundary=frame")

@app.route("/video3_violation")
def video3_violation():
    cap = cv2.VideoCapture(VIDEO_3)
    return Response(generate_frames(cap, violation_model, violation=True),
                    mimetype="multipart/x-mixed-replace; boundary=frame")

@app.route("/video4_violation")
def video4_violation():
    cap = cv2.VideoCapture(VIDEO_4)
    return Response(generate_frames(cap, violation_model, violation=True),
                    mimetype="multipart/x-mixed-replace; boundary=frame")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
