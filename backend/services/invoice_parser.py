import re
from datetime import datetime
from typing import Dict, Optional, List

# Regex Patterns
DATE_PATTERNS = [
    r'\b(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})\b',  # dd/mm/yyyy or dd-mm-yyyy
    r'\b(\d{4})[/-](\d{1,2})[/-](\d{1,2})\b',    # yyyy-mm-dd
    r'\b(\d{1,2})\s+(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\s+(\d{4})\b' # dd month yyyy (fr)
]

AMOUNT_PATTERNS = [
    r'Total\s*(?:TTC)?\s*[:\s]?\s*(\d+[.,]\d{2})\s*€?',  # Total: 100.00
    r'Montant\s*total\s*[:\s]?\s*(\d+[.,]\d{2})',       # Montant total: 100.00
    r'(\d+[.,]\d{2})\s*€',                              # 100.00 € (risky, but useful fallback)
]

INVOICE_NO_PATTERNS = [
    r'Facture\s*n°\s*[:\s]?\s*([A-Za-z0-9-]+)',         # Facture n° 123
    r'Invoice\s*No\.?\s*[:\s]?\s*([A-Za-z0-9-]+)',      # Invoice No 123
    r'Numéro\s*:\s*([A-Za-z0-9-]+)',                    # Numéro : 123
]

def extract_dates(text: str) -> List[str]:
    dates = []
    for pattern in DATE_PATTERNS:
        matches = re.findall(pattern, text, re.IGNORECASE)
        for match in matches:
            # Normalize to string for now, could parse to datetime obj
            if isinstance(match, tuple):
                dates.append("-".join(match))
            else:
                dates.append(match)
    return dates

def extract_total_amount(text: str) -> Optional[float]:
    # Look for explicitly labeled totals first
    for pattern in AMOUNT_PATTERNS:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            amount_str = match.group(1).replace(',', '.')
            try:
                return float(amount_str)
            except ValueError:
                continue
    return None

def extract_invoice_number(text: str) -> Optional[str]:
    for pattern in INVOICE_NO_PATTERNS:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            return match.group(1)
    return None

def extract_key_value_pairs(text: str) -> Dict[str, str]:
    """
    Extracts patterns looking like 'Label : Value' or 'Label: Value'.
    Limits label length to avoid false positives.
    """
    kv_pairs = {}
    # Regex: Start of line, capture label (2-40 chars), colon, capture value
    pattern = r'(?m)^([A-Za-zÀ-ÿ0-9\s\.\(\)\-]{2,40})\s*[:]\s*(.+)$'
    matches = re.findall(pattern, text)
    for label, value in matches:
        clean_label = label.strip()
        clean_value = value.strip()
        if clean_label and clean_value:
            kv_pairs[clean_label] = clean_value
    return kv_pairs

def extract_emails(text: str) -> List[str]:
    return list(set(re.findall(r'[\w\.-]+@[\w\.-]+\.\w+', text)))

def extract_phones(text: str) -> List[str]:
    # French phone numbers mainly
    return list(set(re.findall(r'(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}', text)))

def parse_invoice_text(text: str) -> Dict[str, any]:
    """
    Parses raw text and attempts to extract structured data (Invoice specific + Generic).
    """
    return {
        "invoice_number": extract_invoice_number(text),
        "dates_found": extract_dates(text),
        "total_amount": extract_total_amount(text),
        "generic_data": extract_key_value_pairs(text), # New: For "Convention" files
        "emails": extract_emails(text),                 # New
        "phones": extract_phones(text)                  # New
    }
