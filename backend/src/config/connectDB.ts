import mysql from "mysql2/promise";
import { userMigration } from "../MySQLmigrations/user.migration.ts";

const DATABASE_NAME = "myq_database";

let initialPool: mysql.Pool;
let pool: mysql.Pool;

export async function connectDB() {
  const DB_HOST = String(process.env.DB_HOST);
  const DB_PORT = Number(process.env.DB_PORT);
  const DB_USER = String(process.env.DB_USER);
  const DB_PASSWORD = String(process.env.DB_PASSWORD);

  if (!initialPool) {
    initialPool = mysql.createPool({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      port: DB_PORT,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      ssl: {
        rejectUnauthorized: false,
      },
    });
  }

  if (!pool) {
    pool = mysql.createPool({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DATABASE_NAME,
      port: DB_PORT,
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      ssl: {
        rejectUnauthorized: false,
      },
    });
  }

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
