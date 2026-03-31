CREATE DATABASE portfolio;

USE portfolio;

CREATE TABLE projects (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    file_path VARCHAR(255),
    type VARCHAR(50)
);

CREATE TABLE education (
    id INT PRIMARY KEY,
    content TEXT
);

INSERT INTO education VALUES (1, 'Your education here');

CREATE TABLE admin (
    id INT PRIMARY KEY AUTO_INCREMENT,
    email VARCHAR(100),
    password VARCHAR(100)
);

INSERT INTO admin (email, password) VALUES ('admin@gmail.com', '1234');