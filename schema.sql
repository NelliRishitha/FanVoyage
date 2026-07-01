-- FanVoyage Database Schema
-- Use this schema for your MySQL database

CREATE DATABASE IF NOT EXISTS fanvoyage;
USE fanvoyage;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE
);

-- Events table
CREATE TABLE IF NOT EXISTS events (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  location VARCHAR(255) NOT NULL,
  date DATETIME NOT NULL,
  sport VARCHAR(100) DEFAULT 'General'
);

-- Bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  event_id INT NOT NULL,
  seats INT NOT NULL,
  total_price DECIMAL(10, 2) NOT NULL,
  booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (event_id) REFERENCES events(id)
);

-- Seed Data
INSERT INTO users (name, email) VALUES ('Demo User', 'demo@fanvoyage.com');

INSERT INTO events (title, location, date, sport) VALUES 
('Champions League Final', 'London, UK', '2026-05-30 20:00:00', 'Football'),
('IPL Grand Finale', 'Mumbai, India', '2026-05-25 19:30:00', 'Cricket'),
('Wimbledon Finals', 'London, UK', '2026-07-12 14:00:00', 'Tennis');
