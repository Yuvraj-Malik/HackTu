import os
import random
import shutil
import glob

# CONFIG
RAW_DIR = "raw_data"
OUT_DIR = "dataset"
TRAIN_RATIO = 0.8
SEED = 42
IMG_EXT = (".jpg", ".jpeg", ".png")

random.seed(SEED)

# 🔥 STEP 1: DELETE OLD DATASET
if os.path.exists(OUT_DIR):
    print("🧹 Deleting old dataset folder...")
    shutil.rmtree(OUT_DIR)

# 🔥 STEP 2: RECREATE STRUCTURE
for split in ["train", "val"]:
    for cls in os.listdir(RAW_DIR):
        os.makedirs(os.path.join(OUT_DIR, split, cls), exist_ok=True)

print("📁 Fresh dataset folders created")

# 🔥 STEP 3: SHUFFLE + SPLIT
for cls in os.listdir(RAW_DIR):
    cls_path = os.path.join(RAW_DIR, cls)

    if not os.path.isdir(cls_path):
        continue

    images = [
        img for img in os.listdir(cls_path)
        if img.lower().endswith(IMG_EXT)
    ]

    random.shuffle(images)   # ✅ SHUFFLE (IMPORTANT)

    split_idx = int(len(images) * TRAIN_RATIO)
    train_imgs = images[:split_idx]
    val_imgs = images[split_idx:]

    for img in train_imgs:
        shutil.copy(
            os.path.join(cls_path, img),
            os.path.join(OUT_DIR, "train", cls, img)
        )

    for img in val_imgs:
        shutil.copy(
            os.path.join(cls_path, img),
            os.path.join(OUT_DIR, "val", cls, img)
        )

    print(f"{cls}: {len(train_imgs)} train | {len(val_imgs)} val")

print("\n✅ CLEAN SHUFFLED SPLIT DONE SUCCESSFULLY")
