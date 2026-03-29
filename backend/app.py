from flask import Flask, request, jsonify
import pickle
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Load trained model
model = pickle.load(open("model.pkl", "rb"))

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json

    # Convert input to DataFrame (IMPORTANT)
    features = pd.DataFrame([{
        'Geographical Location (Latitude)': float(data['latitude']),
        'Geographical Location (Longitude)': float(data['longitude']),
        'Nitrogen (mg/L)': float(data['nitrogen']),
        'Phosphorus (mg/L)': float(data['phosphorus'])
    }])

    # Prediction
    pred = model.predict(features)[0]

    # Sewage Level
    if pred == 0:
        level = "Low"
    elif pred == 1:
        level = "Medium"
    else:
        level = "High"

    # Blockage Detection
    blockage = "Yes" if pred == 2 else "No"

    # Blockage Type Logic
    nitrogen = float(data['nitrogen'])
    phosphorus = float(data['phosphorus'])

    if nitrogen > 15:
        blockage_type = "Organic Waste"
    elif phosphorus > 10:
        blockage_type = "Chemical Sludge"
    else:
        blockage_type = "Plastic/Debris"

    # Maintenance Suggestion
    if pred == 2:
        maintenance = "Immediate cleaning required"
    elif pred == 1:
        maintenance = "Monitor and schedule maintenance"
    else:
        maintenance = "No action required"

    return jsonify({
        "sewage_level": level,
        "blockage": blockage,
        "blockage_type": blockage_type,
        "maintenance": maintenance
    })

if __name__ == "__main__":
    app.run(debug=True)