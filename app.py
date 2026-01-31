from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Fixed the typo to 'listings'
listings = [
    {
        "id": 1, 
        "name": "The Azure Villa", 
        "price": "$8,500,000", 
        "specs": "6 Beds | 8 Baths",
        "img": "https://images.unsplash.com"
    },
    {
        "id": 2, 
        "name": "Ivory Ridge Mansion", 
        "price": "$12,000,000", 
        "specs": "8 Beds | 10 Baths",
        "img": "https://images.unsplash.com"
    },
    {
        "id": 3, 
        "name": "Marble Arch Estate", 
        "price": "$5,750,000", 
        "specs": "5 Beds | 5 Baths",
        "img": "https://images.unsplash.com"
    }
]

@app.route('/')
def home():
    return "Luxury API is online. Go to /api/listings"

@app.route('/api/listings')
def get_listings():
    return jsonify(listings)

# THIS IS THE MISSING PART THAT KEEPS THE TERMINAL ALIVE
if __name__ == '__main__':
    app.run(debug=True, port=5000)
