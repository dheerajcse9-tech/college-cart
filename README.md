# CollegeMart

## Overview

CollegeMart is a full-stack campus marketplace built specifically for college students. The platform allows students to buy, sell, and rent products securely within their college community. Unlike traditional marketplaces, CollegeMart focuses on verified student interactions and a controlled buying workflow that prevents spam and improves trust.

The project was built to solve the common problem of students struggling to find affordable second-hand products such as books, calculators, electronics, lab equipment, bicycles, furniture, and other college essentials.

---

# Problem Statement

Students often need to buy or sell used items, but existing platforms like OLX and Facebook Marketplace are not designed specifically for college communities. They lack verification, trust, and organized communication.

CollegeMart solves this by creating a dedicated marketplace for students with secure authentication, purchase approval workflows, and role-based administration.

---

# Features

## Authentication
- Google OAuth Login
- JWT Authentication
- Secure User Sessions
- Profile Management

## Marketplace
- Post Products
- Buy Products
- Rent Products
- Product Categories
- Product Details
- Product Search
- Image Uploads

## Product Listings
Each listing includes:
- Product Name
- Description
- Price
- Category
- Images
- Sell/Rent Option
- Seller Information
- Availability Status

## Purchase Request Workflow

Instead of allowing direct messaging, buyers must first send a purchase request.

Workflow:

Buyer
↓
Purchase Request
↓
Seller Reviews Request
↓
Seller Approves
↓
Chat Unlocked
↓
Transaction Completed

This workflow significantly reduces spam and unwanted messages.

## Chat System
- Chat only after seller approval
- Buyer-Seller Conversations
- Product-specific Chats

## Notifications
- Purchase Requests
- Seller Approval
- New Messages
- Transaction Updates
- Admin Announcements

## Admin Dashboard
- Manage Users
- Manage Products
- View Marketplace Statistics
- Ban/Unban Users
- Remove Listings
- Publish Announcements

---

# Tech Stack

## Frontend
- HTML
- CSS
- JavaScript

## Backend
- Node.js
- Express.js

## Database
- MongoDB Atlas
- Mongoose

## Authentication
- Google OAuth
- JWT

## Cloud Storage
- Cloudinary
- Multer
- Multer Storage Cloudinary

## Security
- Helmet
- Express Rate Limiter
- JWT Middleware
- Role-Based Authorization

---

# Backend Architecture

The backend follows a modular architecture.

Modules include:
- Authentication
- Products
- Purchase Requests
- Messaging
- Notifications
- Admin
- Database Models

---

# Database Models

- User
- Product
- PurchaseRequest
- Message
- Notification
- Announcement

---

# APIs

Authentication
- Google Login
- Verify User
- Profile Completion

Products
- Create Product
- Get Products
- Product Details
- Update Product
- Delete Product

Purchase Requests
- Send Request
- Accept Request
- Reject Request
- Complete Deal

Messaging
- Send Message
- Fetch Chats

Notifications
- Fetch Notifications
- Mark as Read

Admin
- Dashboard Analytics
- User Management
- Product Management
- Announcement Management

---

# Security

- JWT Authentication
- Protected Routes
- Role-Based Access Control
- Helmet Security Middleware
- Express Rate Limiter
- Input Validation
- Cloud Image Storage

---

# Project Highlights

- Full Stack Marketplace
- RESTful API Architecture
- Google OAuth Authentication
- JWT Authorization
- MongoDB Atlas Integration
- Cloudinary Image Storage
- Secure Purchase Approval Workflow
- Notification System
- Admin Dashboard
- Scalable Backend Design
- Modular Express Architecture

---

# Skills Demonstrated

- Full Stack Development
- Backend Development
- REST API Design
- Authentication & Authorization
- MongoDB Database Design
- Express.js
- Node.js
- Cloudinary Integration
- Security Best Practices
- CRUD Operations
- Role-Based Access Control (RBAC)
- Scalable System Design

---

# Why I Built This

I wanted to build a real-world full-stack application that solves an actual problem faced by college students. The project helped me gain practical experience in designing secure backend systems, implementing authentication, integrating cloud services, building scalable APIs, and creating a complete end-to-end product from scratch.