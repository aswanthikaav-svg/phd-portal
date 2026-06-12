-- MySQL-compatible basic schema to complement Sequelize models.
-- Adjust as needed; Sequelize will normally create tables automatically when syncing.

CREATE TABLE IF NOT EXISTS `Users` (
  `id` CHAR(36) PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `role` VARCHAR(100) NOT NULL,
  `isActive` TINYINT(1) DEFAULT 1,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `Guides` (
  `id` CHAR(36) PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `department` VARCHAR(255),
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `Scholars` (
  `id` CHAR(36) PRIMARY KEY,
  `userId` CHAR(36),
  `enrollmentNo` VARCHAR(255),
  `program` VARCHAR(255),
  `admissionStatus` VARCHAR(100) DEFAULT 'pending',
  `guideId` CHAR(36),
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`guideId`) REFERENCES `Guides`(`id`)
);

CREATE TABLE IF NOT EXISTS `Admissions` (
  `id` CHAR(36) PRIMARY KEY,
  `scholarId` CHAR(36),
  `proposalUrl` TEXT,
  `status` VARCHAR(100) DEFAULT 'submitted',
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`scholarId`) REFERENCES `Scholars`(`id`)
);

CREATE TABLE IF NOT EXISTS `Notifications` (
  `id` CHAR(36) PRIMARY KEY,
  `userId` CHAR(36),
  `type` VARCHAR(100),
  `message` TEXT,
  `meta` JSON,
  `read` TINYINT(1) DEFAULT 0,
  `createdAt` DATETIME DEFAULT CURRENT_TIMESTAMP,
  `updatedAt` DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `Users`(`id`)
);

-- Additional tables (DAC/Viva/Colloquium/Thesis) can be added similarly
