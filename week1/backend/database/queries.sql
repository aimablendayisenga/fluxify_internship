-- USERS TABLE
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
-- CATEGORIES TABLE
CREATE TABLE categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);
-- PRODUCTS TABLE
CREATE TABLE products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    stock_quantity INT,
    category_id INT,
    FOREIGN KEY (category_id) REFERENCES categories(id)
);
-- ORDERS TABLE
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    order_date DATE,
    total_amount DECIMAL(10,2),
    status VARCHAR(50),
    FOREIGN KEY (user_id) REFERENCES users(id)
);
-- ORDER ITEMS TABLE
CREATE TABLE order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    product_id INT,
    quantity INT,
    price DECIMAL(10,2),
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (product_id) REFERENCES products(id)
);

INSERT INTO users (name, email, password) VALUES
('Alice Johnson', 'alice@gmail.com', '12345'),
('Bob Smith', 'bob@gmail.com', '12345'),
('Chris Evans', 'chris@gmail.com', '12345'),
('Diana Prince', 'diana@gmail.com', '12345'),
('Eric Brown', 'eric@gmail.com', '12345');

INSERT INTO categories (name, description) VALUES
('Electronics', 'Devices and gadgets'),
('Clothing', 'Fashion items'),
('Home', 'Home essentials');

INSERT INTO products (name, description, price, stock_quantity, category_id) VALUES
('Laptop', 'Gaming laptop', 800, 10, 1),
('Phone', 'Smartphone', 500, 20, 1),
('T-Shirt', 'Cotton shirt', 20, 50, 2),
('Chair', 'Office chair', 100, 15, 3),
('Table', 'Wooden table', 150, 8, 3);

INSERT INTO orders (user_id, order_date, total_amount, status) VALUES
(1, '2026-05-01', 1000, 'Pending'),
(2, '2026-05-02', 500, 'Completed'),
(3, '2026-05-03', 200, 'Shipped');

INSERT INTO order_items (order_id, product_id, quantity, price) VALUES
(1, 1, 1, 800),
(1, 3, 1, 20),
(2, 2, 1, 500),
(3, 4, 2, 200);

-- JOIN USERS AND ORDERS
SELECT users.name, orders.order_date, orders.total_amount
FROM users
JOIN orders ON users.id = orders.user_id;

-- UPDATE PRODUCT PRICE
UPDATE products
SET price = 900
WHERE id = 1;

-- DELETE A PRODUCT
DELETE FROM products
WHERE id = 5;

-- COMPLEX QUERY WITH FILTER + ORDER + LIMIT
SELECT *
FROM products
WHERE price > 50
ORDER BY price DESC
LIMIT 3;