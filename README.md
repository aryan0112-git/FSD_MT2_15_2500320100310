# FSD_MT2_15_2500320100310
# E-Commerce Management System

## Full Stack Development (FSD) Lab Practical

### Project Overview
The E-Commerce Management System is a backend-based web application developed using Node.js, Express.js and MongoDB. It provides RESTful APIs to manage products, shopping carts and customer orders efficiently.

The project demonstrates CRUD operations, database connectivity, API development, input validation and error handling.

### Technologies Used
- Node.js – JavaScript Runtime Environment
- Express.js – Backend Framework
- MongoDB – NoSQL Database
- Mongoose – MongoDB Object Data Modeling
- Postman – API Testing
- Git & GitHub – Version Control

### Project Modules

**1. Product Management**
- Add new products.
- View all products.
- Retrieve product by ID.
- Update product details.
- Delete products.
- Validate product price and stock.

**2. Shopping Cart Management**
- Add products to cart.
- View user's shopping cart.
- Update product quantity.
- Remove products from cart.
- Check product availability and stock.

**3. Order Management**
- Place new orders.
- View all orders.
- Retrieve order by ID.
- Update order status.
- Calculate total order amount dynamically.
- Automatically update product stock after successful order placement.

**4. API Quality and Testing**
- Input validation.
- Error handling.
- HTTP status code management.
- REST API testing using Postman.

### Project Folder Structure

```text
FSD_Ecommerce_Management_System/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── productController.js
│   ├── cartController.js
│   └── orderController.js
│
├── middleware/
│   └── errorHandler.js
│
├── models/
│   ├── Product.js
│   ├── Cart.js
│   └── Order.js
│
├── routes/
│   ├── productRoutes.js
│   ├── cartRoutes.js
│   └── orderRoutes.js
│
├── postman/
│   └── FSD_Ecommerce_API.postman_collection.json
│
├── .env.example
├── .gitignore
├── package.json
├── server.js
└── README.md
```

### Installation and Setup

**Step 1: Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**Step 2: Open project directory**

```bash
cd FSD_Ecommerce_Management_System
```

**Step 3: Install dependencies**

```bash
npm install
```

**Step 4: Configure environment variables**

Create a `.env` file in the root directory.

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/ecommerce_db
```

**Step 5: Start the server**

```bash
npm run dev
```

Server will run at:

`http://localhost:5000`

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/products | Add product |
| GET | /api/products | Get all products |
| GET | /api/products/:id | Get product by ID |
| PUT | /api/products/:id | Update product |
| DELETE | /api/products/:id | Delete product |
| POST | /api/cart | Add to cart |
| GET | /api/cart/:userName | Get user cart |
| PUT | /api/cart/:id | Update cart |
| DELETE | /api/cart/:id | Remove cart item |
| POST | /api/orders | Place order |
| GET | /api/orders | Get all orders |
| GET | /api/orders/:id | Get order by ID |
| PUT | /api/orders/:id/status | Update order status |

### HTTP Status Codes

- 200 – OK
- 201 – Created
- 400 – Bad Request
- 404 – Not Found
- 500 – Internal Server Error

### API Testing

All REST API endpoints are tested using Postman.

The Postman collection is available in the `postman` folder.

### Learning Outcomes

- Understanding RESTful API development.
- Working with Node.js and Express.js.
- Connecting applications with MongoDB.
- Implementing CRUD operations.
- Understanding MVC architecture.
- Performing API testing using Postman.
- Implementing validation and error handling.
- Using Git and GitHub for version control.

### Conclusion

The E-Commerce Management System successfully demonstrates the implementation of backend development concepts through a practical project. It provides an organized way to manage products, shopping carts and customer orders using RESTful APIs and MongoDB.

---

**Developed as part of the Full Stack Development (FSD) Lab Practical.**
