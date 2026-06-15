## Features

- User management
  - Create a user
  - Get all users
  - Get a user by ID
  - Update a user by ID
- Product management
  - Create a product
  - Get all products
  - Get a product by ID
  - Update a product by ID
  - Delete a product by ID
- Order management
  - Create an order by linking a user and a product
  - Get all orders
  - Get an order by ID
  - Order records include user ID, product ID, product name, quantity, total price, and timestamp

## Setup

1. Open a terminal in the `practice` folder.
2. Run `npm install` to install dependencies.
3. Run `npm start` to start the backend.
4. The server runs on port `3001`.

## API Endpoints

### Users

- `GET /users` - list all users
- `GET /users/:id` - get a single user by ID
- `POST /users` - create a user
  - Request body: `{ "name": "string", "email": "string" }`
- `PUT /users/:id` - update a user by ID
  - Request body: `{ "name": "string", "email": "string" }`

### Products

- `GET /products` - list all products
- `GET /products/:id` - get a single product by ID
- `POST /products` - create a product
  - Request body: `{ "name": "string", "price": number, "description": "string" }`
- `PUT /products/:id` - update a product by ID
  - Request body: `{ "name": "string", "price": number, "description": "string" }`
- `DELETE /products/:id` - delete a product by ID

### Orders

- `GET /orders` - list all orders
- `GET /orders/:id` - get a single order by ID
- `POST /orders` - create a new order
  - Request body: `{ "userId": number, "productId": number, "quantity": number }`

## Notes

- Data is stored in memory and is reset when the server restarts.
