import tensorflow as tf
import numpy as np
from tensorflow.keras.preprocessing.image import ImageDataGenerator

model = tf.keras.models.load_model("plant_disease_model.h5")

VAL_DIR = "dataset/val"
IMG_SIZE = (224, 224)
BATCH_SIZE = 32

val_gen = ImageDataGenerator(rescale=1./255)

val_data = val_gen.flow_from_directory(
    VAL_DIR,
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    shuffle=False
)

y_true = val_data.classes
class_names = list(val_data.class_indices.keys())

y_pred_prob = model.predict(val_data)
y_pred = np.argmax(y_pred_prob, axis=1)

print("\n===== CLASS WISE ACCURACY =====")
for i, name in enumerate(class_names):
    acc = np.mean(y_pred[y_true == i] == i) * 100
    print(f"{name}: {acc:.2f}%")
