# WasteWise AI 🌱

**Smart Food Inventory and Waste Management System**

WasteWise AI is a food inventory management application designed to help restaurants, cafeterias, and food businesses monitor stock, track expiry dates, and reduce food waste through AI-assisted insights.

## Key Features

- **Inventory Management:** Add and manage food items.
- **Expiry Tracking:** Monitor food items based on their expiry dates.
- **Status Monitoring:** Identify fresh, expiring-soon, and expired items.
- **Dashboard:** View inventory statistics in one place.
- **AI-Powered Insights:** Generate inventory analysis and food waste reduction suggestions using Google Gemini.
- **Delete Items:** Remove unwanted inventory records.

## Technology Stack

| Component | Technology |
|---|---|
| Backend | Python, FastAPI |
| Frontend | HTML, CSS, JavaScript |
| Database | SQLite |
| ORM | SQLAlchemy |
| AI Integration | Google Gemini API |
| Template Engine | Jinja2 |

## Project Structure

```text
WasteWise_AI/
│
├── main.py
├── database.py
├── ai_service.py
├── requirements.txt
├── .env
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── script.js
│
└── data/
    └── wastewise.db
```

## Installation and Setup

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Open the project folder**

```bash
cd WasteWise_AI
```

**3. Install dependencies**

```bash
python -m pip install -r requirements.txt
```

**4. Configure the Gemini API key**

Create a `.env` file in the project root:

```env
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
```

Replace the placeholder with your own API key. Never upload your API key to GitHub.

**5. Run the application**

```bash
python -m uvicorn main:app --reload
```

**6. Open in your browser**

```text
http://127.0.0.1:8000
```

## Future Improvements

- Food waste analytics and visual reports.
- Inventory category-wise filtering.
- Downloadable inventory reports.
- Improved AI recommendations.
- Multi-user inventory management.

## Project Objective

To make food inventory management more organized, encourage responsible food usage, and help businesses make better inventory decisions.

---

**Developed as a Python and AI project.**