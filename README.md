# E-commerce Application

This is a sample e-commerce application built with Next.js.

## Setup Instructions

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run the development server:**

   ```bash
   npm run dev
   ```

   The application will be available at [http://localhost:3000](http://localhost:3000).

## Features Implemented

*   **Product Listing:** The application fetches and displays a list of products from a public API.
*   **Product Detail View:** Users can click on a product to view its details.
*   **Favorites:** Users can mark products as favorites. The favorites are stored locally in the browser.
*   **Theme Switcher:** The application supports both light and dark themes.

## Assumptions / Trade-offs

*   **API:** The application uses the [Fake Store API](https://fakestoreapi.com/) for product data. This is a public API that does not require authentication.
*   **Favorites:** The favorites feature is implemented on the client-side and does not persist data to a server. This is a trade-off for simplicity.
*   **HTTP Client:** The application uses `axios` for making HTTP requests. `axios` provides a convenient and consistent API for making requests, but it adds a small overhead to the application.
