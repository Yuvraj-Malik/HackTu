import os
import random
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

VAL_DIR = "dataset/val"

# 1️⃣ Pick random class folder
true_class = random.choice(os.listdir(VAL_DIR))
class_path = os.path.join(VAL_DIR, true_class)

# 2️⃣ Pick random image from that class
img_name = random.choice(os.listdir(class_path))
img_path = os.path.join(class_path, img_name)

# 3️⃣ Load & preprocess image
img = image.load_img(img_path, target_size=(224, 224))
img = image.img_to_array(img) / 255.0
img = np.expand_dims(img, axis=0)

# 4️⃣ Predict
preds = model.predict(img)
predicted_class = CLASS_NAMES[np.argmax(preds)]
confidence = float(np.max(preds))

# 5️⃣ Print results
print("🖼 Image Path:", img_path)
print("✅ TRUE CLASS:", true_class)
print("🤖 PREDICTED:", predicted_class)
print("🎯 CONFIDENCE:", round(confidence, 3))
