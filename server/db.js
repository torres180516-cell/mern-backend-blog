import { createPool } from 'mysql2/promise';

export const pool = createPool({
    host: '192.168.40.11',
    port: 3306,
    user: 'usr_usuario',
    password: 'Ucc2025*',
    database: 'taskdb'
});

// ✅ PRUEBA DE CONEXIÓN
pool.getConnection()
  .then(conn => {
    console.log('✅ Conexión exitosa a la base de datos');
    conn.release();
  })
  .catch(err => {
    console.error('❌ Error de conexión:', err.message);
  });
