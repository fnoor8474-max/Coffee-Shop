# Beans & Brew Coffee Shop

A responsive, front-end coffee shop website for **Beans & Brew**, designed to showcase a warm café experience and an easy-to-browse menu.

## Overview

Beans & Brew is a static website built with HTML, CSS, and JavaScript. It presents hot coffee, cold coffee, sodas and beverages, and desserts in a clean, product-focused layout. Visitors can search the available menu, add items to a cart, remove items, and retain the cart between page refreshes.

## Features

- Responsive navigation and menu layout
- Dedicated pages for hot coffee, cold coffee, sodas, and desserts
- Product search with live filtering
- Shopping cart with quantity management
- Persistent cart data using browser `localStorage`
- Remove-all-items and individual-item removal options
- About, contact, privacy, terms, and track-order sections
- Responsive design for desktop, tablet, and mobile screens

## Technology Stack

- HTML5 for page structure
- CSS3 for layout, styling, and responsive behavior
- Vanilla JavaScript for search and cart functionality
- Browser `localStorage` for cart persistence

## Project Structure

```text
Coffee-Shop/
└── BeansAndBrew_with_JavaScript (1)/
    └── coffee shop web/
        ├── index.html
        ├── about.html
        ├── contact.html
        ├── hot.html
        ├── cold.html
        ├── soda.html
        ├── Dessert.html
        ├── Privacy.html
        ├── terms.html
        ├── stylesheet.css
        ├── index.js
        └── images/
```

## Getting Started

### Prerequisites

No external packages or build tools are required.

### Run Locally

1. Clone the repository:

```bash
git clone https://github.com/fnoor8474-max/Coffee-Shop.git
```

2. Open the project directory:

```bash
cd "Coffee-Shop/BeansAndBrew_with_JavaScript (1)/coffee shop web"
```

3. Open `index.html` directly in a web browser, or run a local server:

```bash
python -m http.server 8000
```

4. Visit `http://localhost:8000` in your browser.

## Usage

- Use the navigation bar to browse the café information and menu categories.
- Enter an item name in the search field to filter cards on the current page.
- Select **Add to Cart** to add a menu item.
- Use **Remove** to delete an individual item or **Clear Cart** to empty the cart.
- Refresh the page to confirm that saved cart items remain available.

## Pages

- `index.html` — Home page and menu categories
- `hot.html` — Hot coffee selection
- `cold.html` — Cold coffee selection
- `soda.html` — Soda and beverage selection
- `Dessert.html` — Dessert selection
- `about.html` — Café and coffee information
- `contact.html` — Contact information
- `Privacy.html` — Privacy policy
- `terms.html` — Terms and conditions

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository.
2. Create a new branch for your change.
3. Make your updates and test them locally.
4. Submit a pull request with a clear description of the change.

## License

No license has been specified for this project. All rights reserved unless a license is added by the repository owner.

## Contact

For project updates or questions, use the contact page in the website or open an issue in this repository.
