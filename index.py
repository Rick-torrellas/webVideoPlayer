from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse

app = FastAPI()

# Montar el directorio de archivos estáticos
app.mount("/", StaticFiles(directory=".",html="true"), name="static")

