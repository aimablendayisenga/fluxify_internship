# 🛒 E-Commerce Database ERD (Online Shop System)

## 📌 Overview
This project represents an Entity Relationship Diagram (ERD) for an online shop (e-commerce) system. The database is designed to efficiently manage users, products, orders, categories, and payments while maintaining clear relationships between all entities.

## 👤 Users Table
Stores customer information:
- Name
- Email
- Password
- Phone
- Address

Each user can place multiple orders.

## 🧾 Orders Table
Stores order details:
- Order date
- Status
- Total amount

Each order is linked to a user via `user_id`.

## 📦 Order Items Table
Breaks orders into products:
- Order ID
- Product ID
- Quantity
- Price

Enables many-to-many relationship between orders and products.

## 🛍️ Products Table
Stores product information:
- Name
- Description
- Price
- Stock quantity

Each product belongs to a category.

## 🗂️ Categories Table
Organizes products into groups.
One category → many products.

## 💳 Payments Table
Tracks payment transactions:
- Order ID
- Payment method
- Amount
- Status

Ensures financial tracking for each order.

## 🔗 Relationships Summary
- Users → Orders (1:M)
- Orders → Order Items (1:M)
- Products → Order Items (1:M)
- Categories → Products (1:M)
- Orders → Payments (1:1)

## 🚀 Purpose
This ERD supports a scalable and efficient e-commerce system with strong relational integrity.
