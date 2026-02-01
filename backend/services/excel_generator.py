import pandas as pd
import io
from typing import Dict, List

def generate_invoice_excel(data: Dict[str, any]) -> io.BytesIO:
    """
    Generates an Excel file from the extracted invoice data.
    """
    # Create a DataFrame for the main info
    # We'll create a simple structure: Header info, then potentially lines if we had them.
    # For now, just a summary row since we only have global data.
    
    summary_data = {
        "Numéro Facture": [data.get("invoice_number", "N/A")],
        "Date": [data.get("dates_found", ["N/A"])[0] if data.get("dates_found") else "N/A"],
        "Total TTC": [data.get("total_amount", 0.0)],
        # Add simpler columns for tax accountant
        "Type": ["Achat/Facture"],
        "Statut": ["À traiter"]
    }
    
    df_summary = pd.DataFrame(summary_data)
    
    output = io.BytesIO()
    # Use ExcelWriter to handle multiple sheets or formatting if needed
    with pd.ExcelWriter(output, engine='openpyxl') as writer:
        df_summary.to_excel(writer, index=False, sheet_name='Synthèse')
        
        # We can add a "Raw Text" sheet for verification
        df_raw = pd.DataFrame({"Texte Extrait": [data.get("raw_text_preview", "")]}) # structured data might need raw text passed if we want it
        # simpler: just the summary for now.
    
    output.seek(0)
    return output
