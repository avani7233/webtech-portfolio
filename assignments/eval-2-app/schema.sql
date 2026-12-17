CREATE DATABASE IF NOT EXISTS apartment_maintenance;
USE apartment_maintenance;

CREATE TABLE users (
  user_id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(100) NOT NULL,
  role ENUM('resident', 'admin') NOT NULL,
  flat_no VARCHAR(20) DEFAULT NULL
);

CREATE TABLE apartments (
  flat_no VARCHAR(20) PRIMARY KEY,
  block_name VARCHAR(20) NOT NULL,
  resident_name VARCHAR(100) NOT NULL,
  category VARCHAR(80) NOT NULL,
  monthly_charge DECIMAL(10, 2) NOT NULL
);

CREATE TABLE maintenance_requests (
  request_id INT AUTO_INCREMENT PRIMARY KEY,
  flat_no VARCHAR(20) NOT NULL,
  category VARCHAR(80) NOT NULL,
  description TEXT NOT NULL,
  status ENUM('Pending', 'In Progress', 'Resolved') DEFAULT 'Pending',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (flat_no) REFERENCES apartments(flat_no)
);

CREATE TABLE payments (
  payment_id INT AUTO_INCREMENT PRIMARY KEY,
  flat_no VARCHAR(20) NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  payment_status ENUM('Paid', 'Pending') DEFAULT 'Pending',
  payment_date DATE DEFAULT NULL,
  transaction_ref VARCHAR(60) DEFAULT NULL,
  FOREIGN KEY (flat_no) REFERENCES apartments(flat_no)
);

INSERT INTO users (username, password, role, flat_no) VALUES
('avani_109', 'resident123', 'resident', 'A-109'),
('admin', 'admin123', 'admin', NULL);

INSERT INTO apartments (flat_no, block_name, resident_name, category, monthly_charge) VALUES
('A-109', 'Block A', 'Avani Timmanagoudar', 'Plumbing & Water', 2500.00),
('A-101', 'Block A', 'Rohan Kulkarni', 'Electrical', 2200.00),
('B-204', 'Block B', 'Sneha Patil', 'Lift & Common Area', 2800.00),
('C-302', 'Block C', 'Karthik Rao', 'Security & Sanitation', 2400.00);

INSERT INTO payments (flat_no, amount, payment_status, payment_date, transaction_ref) VALUES
('A-109', 2500.00, 'Paid', '2026-12-05', 'TXN-109-DEC'),
('A-101', 2200.00, 'Pending', NULL, NULL),
('B-204', 2800.00, 'Paid', '2026-12-03', 'TXN-204-DEC'),
('C-302', 2400.00, 'Pending', NULL, NULL);
