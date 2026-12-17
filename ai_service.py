
import os
from dotenv import load_dotenv
from google import genai

load_dotenv()

API_KEY = os.getenv("GEMINI_API_KEY")
client = genai.Client(api_key=API_KEY) if API_KEY else None

def analyze_inventory(items):
    if not client:
        return "Gemini API key is not configured."

    if not items:
        return "Your inventory is empty. Add food items before analysis."

    inventory_text = "\n".join(
        f"{item.name}: {item.quantity} kg, "
        f"Category: {item.category}, "
        f"Expiry: {item.expiry_date}"
        for item in items
    )

    prompt = f"""
You are WasteWise AI, a food waste management assistant.

Analyse this inventory:
{inventory_text}

Provide:
1. Items needing immediate attention.
2. Food waste reduction recommendations.
3. Inventory management suggestions.
4. A short overall summary.

Do not claim food is safe to consume.
Respect the recorded expiry dates.
Use clear, practical language.
"""

    try:
        response = client.models.generate_content(
            model="gemini-3.5-flash-lite",
            contents=prompt
        )
        return response.text or "AI returned an empty response."

    except Exception as e:
        print("Gemini error:", repr(e))
        return f"AI analysis failed: {type(e).__name__}. Check the terminal."
