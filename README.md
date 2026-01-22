# Inventory Allocation System (MERN Stack)

## 📌 Project Overview
This project is a high-concurrency Inventory Allocation System built with **Node.js, Express, MongoDB, and React**. It handles order placement with strict architectural constraints and ensures data integrity during simultaneous requests using **Atomic Database Operations**.

### 🛠️ Tech Stack
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **Frontend:** React (Vite)
* **Architecture:** Controller-Service-Repository Pattern

---

## 📂 Folder Structure
The backend adheres to a strict separation of concerns to ensure scalability and maintainability.

```bash
backend/src/
├── controllers/   # 🎮 Handles HTTP Requests & Responses (No business logic)
├── services/      # 🧠 Contains ALL Business Logic & Validations
├── repositories/  # 🗄️ Strictly Database Queries (Atomic Operations)
├── models/        # 📝 Mongoose Schemas (Product, Order)
├── routes/        # 🛣️ API Definition (Single Endpoint)
└── app.js         # 🚀 Entry Point

⚡ Concurrency & Race Condition Handling
The Challenge: The system must handle edge cases where multiple users try to buy the last remaining stock simultaneously (e.g., Stock = 5, two users order 3).

The Solution: I implemented Optimistic Locking via Atomic Updates instead of a traditional "Read-Check-Write" flow.

Instead of reading stock and then updating it (which creates a race window), the system performs a single atomic query in the Repository Layer:

// src/repositories/productRepository.js
async deductStock(productId, quantity) {
  const result = await Product.updateOne(
    { _id: productId, stock: { $gte: quantity } }, // 🔒 Filter: Only matches if stock is sufficient
    { $inc: { stock: -quantity } }                 // 📉 Update: Atomically decreases stock
  );
  return result.modifiedCount > 0;
}
Logic: If two requests hit the database at the same millisecond, MongoDB processes them sequentially. The second request will fail the { stock: { $gte: quantity } } condition and return failure, preventing negative stock.

🚀 API Documentation
Endpoint: POST /order Description: Places an order.

Request Body:

JSON
{
  "productId": "65ae...",
  "quantity": 3
}
Response (Success - 200):

JSON
{
  "success": true,
  "data": { "message": "Order placed successfully", "orderId": "..." }
}
Response (Fail - 400):

JSON
{
  "success": false,
  "message": "Insufficient stock or concurrency conflict"
}
⚙️ Setup & Installation
Clone the Repository
git clone <your-repo-link>
cd inventory-system

Backend Setup
cd backend
npm install
# Create a .env file with MONGO_URI=your_mongodb_connection_string
node seed.js  # Seeds a test product with Stock=5
node src/app.js

Frontend Setup

cd frontend
npm install
npm run dev