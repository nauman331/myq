import mysql from "mysql2/promise";
import { userMigration } from "../MySQLmigrations/user.migration.ts";
const DATABASE_NAME = "myq_database";

const initialPool = mysql.createPool({
  host: "raddigo-do-user-30860677-0.f.db.ondigitalocean.com",
  user: "doadmin",
  password: "AVNS_PRS00YucrwgFl6az2M2",
  port: 25060,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: {
    rejectUnauthorized: false,
  },
});

const pool = mysql.createPool({
  host: "raddigo-do-user-30860677-0.f.db.ondigitalocean.com",
  user: "doadmin",
  password: "AVNS_PRS00YucrwgFl6az2M2",
  database: DATABASE_NAME,
  port: 25060,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  ssl: {
    rejectUnauthorized: false,
  },
});

export async function connectDB() {
  try {
    const connection = await initialPool.getConnection();
    await connection.query(
      `CREATE DATABASE IF NOT EXISTS \`${DATABASE_NAME}\``,
    );
    console.log(`Database "${DATABASE_NAME}" ensured.`);
    connection.release();

    await pool.getConnection();
    console.log(`Connected to MySQL database: ${DATABASE_NAME}`);

    await userMigration();

    return pool;
  } catch (err) {
    console.error("Database connection failed: ", err);
    throw err;
  }
}

export { pool };
