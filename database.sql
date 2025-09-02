CREATE DATABASE testdb;
USE testdb;

CREATE TABLE Products (
    product_id INT AUTO_INCREMENT PRIMARY KEY,
    product_name VARCHAR(100) NOT NULL,
    product_desc TEXT,
    status ENUM('Draft','Published','Archived') DEFAULT 'Draft',
    created_by VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_by VARCHAR(50),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_deleted BOOLEAN DEFAULT FALSE
);

-- Sample data
INSERT INTO Products (product_name, product_desc, created_by, status)
VALUES 
('Product A','Description A','admin','Draft'),
('Product B','Description B','admin','Published');
