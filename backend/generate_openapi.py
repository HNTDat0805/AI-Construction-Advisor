import json
import os
from pathlib import Path

os.environ["FASTAPI_ENV"] = "development"

from app.main import app

out_path = Path(__file__).parent.parent / "frontend" / "openapi.json"
out_path.write_text(json.dumps(app.openapi(), indent=2), encoding="utf-8")
print("Exported openapi.json successfully")

