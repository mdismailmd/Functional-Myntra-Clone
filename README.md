Myntra Clone - Functional E-commerce Web App
A feature-rich Myntra storefront clone built with a focus on dynamic data rendering and functional cart logic. This project uses a centralized JavaScript data structure (data.js) to simulate a JSON database, allowing for easy updates and scalable product management.

🚀 Key Features
JSON-Driven UI: All product information (images, prices, ratings, brand names) is fetched dynamically from data.js.

Dynamic Filtering: JavaScript logic to filter products by category and price points.

Interactive Bag System: * Real-time "Add to Bag" functionality.

Live bag count badge updates on the navigation bar.

Detailed Price Header: A comprehensive summary in the cart page showing:

Total MRP

Discount on MRP

Convenience Fee

Total Amount Payable

Persistence: Uses localStorage so your selected items remain in the bag even after a page refresh.

🛠️ Tech Stack
Frontend: HTML5, CSS3 (Flexbox & Grid)

Scripting: Vanilla JavaScript (ES6+)

Data Management: JSON-formatted JavaScript Object (data.js)

📂 Project Architecture
Plaintext
├── data/
│   └── data.js          # The "JSON" database containing product objects
├── scripts/
│   ├── index.js         # Logic for the Home page & Product rendering
│   └── bag.js           # Logic for the Bag page & Price calculations
├── styles/
│   ├── index.css        # Main stylesheet
│   └── bag.css          # Cart-specific styling
├── index.html           # Main Landing Page
└── bag.html             # Shopping Bag/Checkout Page
📊 Data Structure (data.js)
The project relies on a structured array of objects. Each product follows this schema:

JavaScript
const items = [
    {
        id: '001',
        image: 'images/1.jpg',
        company: 'Roadster',
        item_name: 'Cotton Pure T-shirt',
        original_price: 1045,
        current_price: 606,
        discount_percentage: 42,
        return_period: 14,
        delivery_date: '10 Oct 2023',
        rating: {
            stars: 4.5,
            count: 1400,
        },
    },
    // ... more items
];


💡 Implementation Highlights
Dynamic Rendering
Instead of hardcoding HTML for every product, the displayItemsOnHomePage() function iterates through the items array and injects the HTML template into the DOM.

Cart State Management
The bag items are tracked using an array of IDs stored in the browser.

