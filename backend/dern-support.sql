-- ============================================
-- Dern-Support Management System
-- Database Schema
-- ============================================

CREATE DATABASE IF NOT EXISTS dern_support;
USE dern_support;

-- ============================================
-- USERS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('customer', 'technician', 'staff', 'admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- TECHNICIANS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS technicians (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL UNIQUE,
  speciality VARCHAR(150) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- REPAIRS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS repairs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  customer_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  device_type VARCHAR(100) NOT NULL DEFAULT 'Laptop',
  status ENUM('Pending', 'Assigned', 'In Progress', 'Completed') NOT NULL DEFAULT 'Pending',
  preferred_date DATE NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (customer_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ============================================
-- ASSIGNMENTS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  repair_id INT NOT NULL,
  technician_id INT NOT NULL,
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status ENUM('Active', 'Completed') NOT NULL DEFAULT 'Active',
  FOREIGN KEY (repair_id) REFERENCES repairs(id) ON DELETE CASCADE,
  FOREIGN KEY (technician_id) REFERENCES technicians(id) ON DELETE CASCADE
);

-- ============================================
-- REPAIR NOTES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS repair_notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  repair_id INT NOT NULL,
  technician_id INT NOT NULL,
  note TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (repair_id) REFERENCES repairs(id) ON DELETE CASCADE,
  FOREIGN KEY (technician_id) REFERENCES technicians(id) ON DELETE CASCADE
);

-- ============================================
-- SEED DATA
-- ============================================

-- Default Admin (password: Admin@123)
INSERT INTO users (name, email, password, role) VALUES
('System Admin', 'admin@dern-support.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin');

-- Default Staff (password: Staff@123)
INSERT INTO users (name, email, password, role) VALUES
('Sarah Lee', 'sarah@dern-support.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'staff'),
('Mark Johnson', 'mark@dern-support.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'staff');

-- Default Technicians (password: Tech@123)
INSERT INTO users (name, email, password, role) VALUES
('Alex Smith', 'alex@dern-support.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'technician'),
('Emma Davis', 'emma@dern-support.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'technician'),
('James Wilson', 'james@dern-support.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'technician');

INSERT INTO technicians (user_id, speciality) VALUES
(4, 'Hardware Repair & Diagnostics'),
(5, 'Software & OS Issues'),
(6, 'Networking & Connectivity');

-- Default Customers (password: password)
INSERT INTO users (name, email, password, role) VALUES
('John Doe', 'john@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer'),
('Michael Brown', 'michael@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer'),
('David Wilson', 'david@example.com', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'customer');

-- Sample Repairs
INSERT INTO repairs (customer_id, title, description, device_type, status, preferred_date) VALUES
(7, 'Laptop not turning on', 'The laptop does not power on when pressing the power button.', 'Laptop', 'In Progress', '2025-05-20'),
(8, 'Screen replacement needed', 'The screen has cracked and needs to be replaced.', 'Laptop', 'Pending', '2025-05-22'),
(9, 'Overheating issue', 'Device overheats and shuts down after 30 minutes of use.', 'Desktop', 'Completed', '2025-05-15'),
(7, 'Blue screen errors', 'Frequent BSOD with memory management error.', 'Desktop', 'Assigned', '2025-05-25'),
(8, 'Battery not charging', 'Battery shows 0% and does not charge when plugged in.', 'Laptop', 'Pending', '2025-05-28');

-- Assignments
INSERT INTO assignments (repair_id, technician_id, status) VALUES
(1, 1, 'Active'),
(3, 2, 'Completed'),
(4, 1, 'Active');

-- Repair Notes
INSERT INTO repair_notes (repair_id, technician_id, note) VALUES
(1, 1, 'Technician assigned to repair. Initial diagnosis started.'),
(1, 1, 'Diagnosing the motherboard. Power IC chip suspected faulty.'),
(3, 2, 'Cleaned dust from fan and replaced thermal paste. Issue resolved.'),
(4, 1, 'Running memory diagnostics. Possible RAM fault detected.');
