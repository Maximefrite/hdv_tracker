from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import json
from pathlib import Path

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DATA_DIR = Path(__file__).parent
CATEGORY_FILE = DATA_DIR / "category_map.json"
TYPE_FILE = DATA_DIR / "type_map.json"

# ---------- CATEGORY ROUTES ----------
@app.get("/api/categories")
def get_categories():
    try:
        with open(CATEGORY_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        return {"categories": list(data.keys())}
    except Exception as e:
        return {"error": str(e)}

@app.get("/api/categories/{category}")
def get_category_items(category: str):
    try:
        with open(CATEGORY_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        if category not in data:
            return {"error": f"Category '{category}' not found"}
        return {"category": category, "items": data[category]}
    except Exception as e:
        return {"error": str(e)}

# ---------- TYPE ROUTES ----------
@app.get("/api/types")
def get_types():
    try:
        with open(TYPE_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        return {"types": list(data.keys())}
    except Exception as e:
        return {"error": str(e)}

@app.get("/api/types/{type_name}")
def get_type_items(type_name: str):
    try:
        with open(TYPE_FILE, "r", encoding="utf-8") as f:
            data = json.load(f)
        if type_name not in data:
            return {"error": f"Category '{type_name}' not found"}
        return {"type": type_name, "items": data[type_name]}
    except Exception as e:
        return {"error": str(e)}

