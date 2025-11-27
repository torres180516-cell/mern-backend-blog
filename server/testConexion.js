import { pool } from './db.js';

try {
  const connection = await pool.getConnection();
  console.log('✅ Conexión exitosa a MariaDB desde el backend');
  connection.release();
} catch (error) {
  console.error('❌ Error conectando a la base de datos:', error.message);
}
