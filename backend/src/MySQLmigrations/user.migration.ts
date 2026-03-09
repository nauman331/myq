import { pool } from "../config/connectDB.ts";

export async function userMigration() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      username VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      profile JSON,
      googleId VARCHAR(100),
      profilePicture VARCHAR(255),
      selectedCoach VARCHAR(50),
      isVerified BOOLEAN DEFAULT FALSE,
      otp VARCHAR(6),
      otpExpiry DATETIME,
      heygenSessionCount INT DEFAULT 0,
      createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);
}
