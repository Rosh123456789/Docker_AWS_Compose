CREATE DATABASE IF NOT EXISTS employeesdb;

USE employeesdb;

CREATE TABLE employees(
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    role VARCHAR(100)
);

INSERT INTO employees(name,role)
VALUES
('John','Developer'),
('Alice','Tester');