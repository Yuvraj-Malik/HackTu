import json

with open("remedies.json") as f:
    remedies = json.load(f)

crop = "Potato"
disease = "Leaf_Blight"

print(remedies[crop][disease]["remedies"])
