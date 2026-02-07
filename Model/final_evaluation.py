import tensorflow as tf
import numpy as np
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from sklearn.metrics import classification_report, confusion_matrix

# Load model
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

# Predictions
y_pred = model.predict(val_data)
y_pred_classes = np.argmax(y_pred, axis=1)
y_true = val_data.classes
class_names = list(val_data.class_indices.keys())

# Accuracy (still show it, but not trust it)
accuracy = np.mean(y_pred_classes == y_true)

print("\n================ HARD EVALUATION =================")
print("Overall Accuracy :", round(accuracy * 100, 2), "%")

# Confusion Matrix
print("\nConfusion Matrix:")
print(confusion_matrix(y_true, y_pred_classes))

# Precision, Recall, F1 (IMPORTANT)
print("\nClassification Report (REAL METRICS):")
print(classification_report(
    y_true,
    y_pred_classes,
    target_names=class_names,
    digits=4
))

print("=================================================")
