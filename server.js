const express = require('express');
const { Pool } = require('pg');

const app = express();
const port = process.env.PORT || 3000;

// Подключение к БД через переменную окружения DATABASE_URL
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

app.get('/', async (req, res) => {
  try {
    const client = await pool.connect();
    const result = await client.query('SELECT NOW() as time');
    client.release();
    
    res.send(`
      <h1>Привет из Coolify! 🚀</h1>
      <p>Связь с PostgreSQL успешно установлена. Изменения применены!!2k!!!</p>
      <p>Время на сервере БД: <b>${result.rows[0].time}</b></p>
    `);
  } catch (err) {
    console.error(err);
    res.status(500).send(`Ошибка БД: ${err.message}`);
  }
});

app.listen(port, () => {
  console.log(`App running on port ${port}`);
});
