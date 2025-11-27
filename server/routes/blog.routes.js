import { Router } from 'express';
import { pool } from '../db.js';

const router = Router();

// Obtener todos los posts
router.get('/posts', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM posts WHERE estatus="activo" ORDER BY fecha_publicacion DESC');
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al obtener posts' });
  }
});

// Crear un nuevo post
router.post('/posts', async (req, res) => {
  const { titulo, contenido, usuario_id, categoria_id } = req.body;

  try {
    const [result] = await pool.query(
      'INSERT INTO posts (titulo, contenido, usuario_id, categoria_id, fecha_publicacion, estatus) VALUES (?, ?, ?, ?, NOW(), "activo")',
      [titulo, contenido, usuario_id, categoria_id]
    );
    res.json({ id: result.insertId, titulo, contenido });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al crear post' });
  }
});

// Editar un post
router.put('/posts/:id', async (req, res) => {
  const { id } = req.params;
  const { titulo, contenido } = req.body;

  try {
    await pool.query('UPDATE posts SET titulo=?, contenido=? WHERE id=?', [titulo, contenido, id]);
    res.json({ message: 'Post actualizado' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al actualizar post' });
  }
});

// Eliminar un post
router.delete('/posts/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query('UPDATE posts SET estatus="inactivo" WHERE id=?', [id]);
    res.json({ message: 'Post eliminado (estatus inactivo)' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error al eliminar post' });
  }
});

export default router;
