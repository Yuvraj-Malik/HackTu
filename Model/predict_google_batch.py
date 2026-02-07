import os
import numpy as np
import tensorflow as tf
from tensorflow.keras.preprocessing import image

# Load trained model
model = tf.keras.models.load_model("plant_disease_model.h5")

# MUST match training order
CLASS_NAMES = [
    "Bacterial_Spot",
    "Healthy",
    "Leaf_Blight",
    "Leaf_Rust"
]

TEST_DIR = "google_test_images"

print("\n🌍 GOOGLE IMAGE BATCH TEST\n")

for img_name in os.listdir(TEST_DIR):
    img_path = os.path.join(TEST_DIR, img_name)

    # Load & preprocess image
    img = image.load_img(img_path, target_size=(224, 224))
    img = image.img_to_array(img) / 255.0
    img = np.expand_dims(img, axis=0)

    # Predict
    preds = model.predict(img)
    predicted_class = CLASS_NAMES[np.argmax(preds)]
    confidence = float(np.max(preds)) * 100

    print(f"Image: {img_name}")
    print(f"  ➜ Predicted Disease : {predicted_class}")
    print(f"  ➜ Confidence        : {confidence:.2f}%\n")



































