import tensorflow as tf
import numpy as np
import matplotlib.pyplot as plt
from tensorflow.keras.preprocessing.image import ImageDataGenerator

# =====================
# LOAD MODEL
# =====================
model = tf.keras.models.load_model("plant_disease_model.h5")

# =====================
# CONFIG
# =====================
VAL_DIR = "dataset/val"
IMG_SIZE = (224, 224)
BATCH_SIZE = 32

# =====================
# LOAD VALIDATION DATA
# =====================
val_gen = ImageDataGenerator(rescale=1./255)

val_data = val_gen.flow_from_directory(
    VAL_DIR,
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    shuffle=False
)

# =====================
# GET TRUE & PRED LABELS
# =====================
y_true = val_data.classes
class_names = list(val_data.class_indices.keys())

y_pred_prob = model.predict(val_data)
y_pred = np.argmax(y_pred_prob, axis=1)

# =====================
# FIND MISCLASSIFIED
# =====================
errors = np.where(y_true != y_pred)[0]
print(f"\nTotal Misclassified Samples: {len(errors)}")

# =====================
# SHOW FIRST 5 ERRORS
# =====================
for i in errors[:5]:
    img_path = val_data.filepaths[i]
    true_label = class_names[y_true[i]]
    pred_label = class_names[y_pred[i]]

    img = plt.imread(img_path)
    plt.imshow(img)
    plt.axis("off")
    plt.title(f"True: {true_label} | Predicted: {pred_label}")
    plt.show()
