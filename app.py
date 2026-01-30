from flask import Flask, jsonify
from flask_cors import CORS # Add this

app = Flask(__name__)
CORS(app) # Enable this for all routes

# This simulates a Database of homes
llistings = [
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

