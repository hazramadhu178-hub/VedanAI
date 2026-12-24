-- VedanAI Database Schema
-- Run: mysql -u root -p < backend/database/schema.sql

CREATE DATABASE IF NOT EXISTS vedanai CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE vedanai;

CREATE TABLE IF NOT EXISTS contact_inquiries (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(100) NOT NULL,
  email       VARCHAR(254) NOT NULL,
  company     VARCHAR(150) DEFAULT NULL,
  phone       VARCHAR(30)  DEFAULT NULL,
  service     VARCHAR(100) NOT NULL,
  message     TEXT         NOT NULL,
  form_source VARCHAR(50)  NOT NULL DEFAULT 'Contact Page',
  is_read     TINYINT(1)   NOT NULL DEFAULT 0,
  is_starred  TINYINT(1)   NOT NULL DEFAULT 0,
  created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS users (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name       VARCHAR(100) NOT NULL,
  email      VARCHAR(254) NOT NULL UNIQUE,
  role       ENUM('Admin','Editor','Viewer') NOT NULL DEFAULT 'Viewer',
  status     ENUM('active','pending','suspended') NOT NULL DEFAULT 'pending',
  avatar     VARCHAR(500) DEFAULT NULL,
  joined     DATE         NOT NULL DEFAULT (CURDATE()),
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS blog_posts (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  title      VARCHAR(255) NOT NULL,
  content    TEXT         NOT NULL,
  published  TINYINT(1)   NOT NULL DEFAULT 0,
  created_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS projects (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  description TEXT         NOT NULL,
  due_date    DATE         DEFAULT NULL,
  created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
);
