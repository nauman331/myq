import mysql from 'mysql2/promise';

    const pool = mysql.createPool({
      host: 'localhost',
      user: 'root',
      database: 'myq'
    });
export async function connectDB() {
  try {
    console.log("Connected to MySQL database.");
    return pool;

  } catch (err) {
    console.error("Database connection failed: ", err);
    throw err;
  }
}


export { pool };