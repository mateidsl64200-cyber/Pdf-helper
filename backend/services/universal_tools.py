import fitz  # PyMuPDF
import io
from typing import List
from pypdf import PdfReader, PdfWriter

def convert_pdf_to_images(file_bytes: bytes) -> List[bytes]:
    """Convertit un PDF en une liste d'images (bytes JPEG)."""
    doc = fitz.open(stream=file_bytes, filetype="pdf")
    images = []
    
    for page in doc:
        pix = page.get_pixmap(matrix=fitz.Matrix(2, 2)) # Zoom x2 for better quality
        img_bytes = pix.tobytes("jpg", quality=90)
        images.append(img_bytes)
        
    return images

def merge_pdfs(files_bytes: List[bytes]) -> bytes:
    """Fusionne plusieurs fichiers PDF en un seul."""
    merger = PdfWriter()
    
    for file_content in files_bytes:
        reader = PdfReader(io.BytesIO(file_content))
        merger.append(reader)
        
    output = io.BytesIO()
    merger.write(output)
    return output.getvalue()

def split_pdf(file_bytes: bytes, page_range: str) -> bytes:
    """
    Extrait des pages spécifiques d'un PDF.
    Format page_range: "1,3-5" (Page 1 et pages 3 à 5)
    Note: Les utilisateurs comptent à partir de 1, mais pypdf à partir de 0.
    """
    reader = PdfReader(io.BytesIO(file_bytes))
    writer = PdfWriter()
    
    # Simple parser pour "1,3-5"
    pages_to_keep = set()
    parts = page_range.split(',')
    
    for part in parts:
        if '-' in part:
            start, end = map(int, part.split('-'))
            for i in range(start, end + 1):
                pages_to_keep.add(i - 1)
        else:
            pages_to_keep.add(int(part) - 1)
            
    for page_num in sorted(pages_to_keep):
        if 0 <= page_num < len(reader.pages):
            writer.add_page(reader.pages[page_num])
            
    output = io.BytesIO()
    writer.write(output)
    return output.getvalue()
