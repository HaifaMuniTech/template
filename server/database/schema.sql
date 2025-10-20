-- Database Schema for User Authentication System

-- Create database (uncomment to use)
-- CREATE DATABASE IF NOT EXISTS auth_template;
-- USE auth_template;

-- Users Table
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_email (email)
);

-- Optional: Add indexes for better query performance
-- CREATE INDEX idx_created_at ON users(created_at);
