from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.responses import StreamingResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from services.pdf_parser import extract_text_from_pdf
from services.invoice_parser import parse_invoice_text
from services.excel_generator import generate_invoice_excel

import io

app = FastAPI()


class InvoiceData(BaseModel):
    invoice_number: Optional[str] = None
    dates_found: List[str] = []
    total_amount: Optional[float] = None
    generic_data: Dict[str, str] = {}
    emails: List[str] = []
    phones: List[str] = []

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "FactoConvert API is running"}

@app.post("/upload")
async def upload_invoice(file: UploadFile = File(...)):
    if file.content_type != "application/pdf":
        raise HTTPException(status_code=400, detail="File must be a PDF")
    
    content = await file.read()
    try:
        text = extract_text_from_pdf(content)
        structured_data = parse_invoice_text(text)
        return {
            "filename": file.filename, 
            "extracted_text": text,
            "data": structured_data
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/export")
async def export_excel(data: InvoiceData):
    try:
        excel_file = generate_invoice_excel(data.dict())
        return StreamingResponse(
            excel_file, 
            media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            headers={"Content-Disposition": "attachment; filename=facture_export.xlsx"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# --- UNIVERSAL TOOLS ENDPOINTS ---

@app.post("/tools/pdf-to-images")
async def pdf_to_images_endpoint(file: UploadFile = File(...)):
    """Convertit la première page du PDF en image (Demo simple pour l'instant)."""
    from services.universal_tools import convert_pdf_to_images
    content = await file.read()
    try:
        images = convert_pdf_to_images(content)
        # Pour simplifier, on renvoie juste la première image direct
        return StreamingResponse(io.BytesIO(images[0]), media_type="image/jpeg")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
