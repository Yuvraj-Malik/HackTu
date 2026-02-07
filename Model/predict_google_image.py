import numpy as np
import tensorflow as tf
from tensorflow.keras.preprocessing import image

# Load model
model = tf.keras.models.load_model("plant_disease_model.h5")

# Class order (MUST match training)
CLASS_NAMES = [
    "Bacterial_Spot",
    "Healthy",
    "Leaf_Blight",
    "Leaf_Rust"
]

# Google image path
IMAGE_PATH = "google_test.jpg"

# Load & preprocess
img = image.load_img(IMAGE_PATH, target_size=(224, 224))
img = image.img_to_array(img) / 255.0
img = np.expand_dims(img, axis=0)

# Predict
preds = model.predict(img)
predicted_class = CLASS_NAMES[np.argmax(preds)]
confidence = float(np.max(preds))

print("\n🌍 GOOGLE IMAGE TEST RESULT")
print("Predicted Disease :", predicted_class)
print("Confidence        :", round(confidence * 100, 2), "%")
