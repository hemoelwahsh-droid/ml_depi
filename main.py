from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from routers.kidney import router as kidney_router
from routers.liver import router as liver_router
from routers.epileptic import router as epileptic_router
from routers.lung import router as lung_router
from routers.alzheimer import router as alzheimer_router

app = FastAPI(
    title="AI Medical Center",
    description="Medical Prediction APIs",
    version="1.0"
)

# ==========================
# Static Files
# ==========================

app.mount("/static", StaticFiles(directory="static"), name="static")

# ==========================
# Templates
# ==========================

templates = Jinja2Templates(directory="templates")

# ==========================
# API Routers
# ==========================

app.include_router(kidney_router)
app.include_router(liver_router)
app.include_router(epileptic_router)
app.include_router(lung_router)
app.include_router(alzheimer_router)

# ==========================
# Home Page
# ==========================

@app.get("/", response_class=HTMLResponse)
async def home(request: Request):
    return templates.TemplateResponse(
        "index.html",
        {
            "request": request
        }
    )

# ==========================
# Load Forms Dynamically
# ==========================

@app.get("/forms/{disease}", response_class=HTMLResponse)
async def load_form(request: Request, disease: str):
    return templates.TemplateResponse(
        f"forms/{disease}.html",
        {
            "request": request
        }
    )