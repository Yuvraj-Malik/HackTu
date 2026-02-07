from fastapi import FastAPI, File, UploadFile, Form
from fastapi.responses import JSONResponse
from PIL import Image
import io
import random

app = FastAPI()

@app.post("/predict")
async def predict(
    file: UploadFile = File(...),
    crop: str = Form(...)
):
    try:
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")

        diseases = ["leaf_blight", "bacterial_spot", "leaf_rust", "healthy"]
        disease = random.choice(diseases)
        confidence = round(random.uniform(80, 95), 2)

        return {
            "crop": crop,
            "disease": disease,
            "confidence_percent": confidence
        }

    except Exception as e:
        return JSONResponse(
            status_code=500,
            content={"error": str(e)}
        )
