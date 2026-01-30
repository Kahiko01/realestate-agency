from flask import Flask, render_template, jsonify

app = Flask(__name__)

# This simulates a Database of homes
listings = [
    {"id": 1, "name": "Cozy Bungalow", "price": "$350,000", "specs": "3 Beds | 2 Baths"},
    {"id": 2, "name": "Suburban Family Home", "price": "$480,000", "specs": "4 Beds | 3 Baths"},
    {"id": 3, "name": "Downtown Apartment", "price": "$250,000", "specs": "2 Beds | 1 Bath"}
]

@app.route('/')
def home():
    return "Backend is running! Visit /api/listings to see the data."

@app.route('/api/listings')
def get_listings():
    return jsonify(listings)

if __name__ == '__main__':
    app.run(debug=True)
