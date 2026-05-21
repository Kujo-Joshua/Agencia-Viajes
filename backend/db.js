const { Pool } = require('pg');

const pool = new Pool({
    user: 'postgres',        // Tu usuario de PostgreSQL (suele ser postgres)
    host: 'localhost',
    database: 'agencia_viajes',
    password: 'admin', // Pon tu contraseña aquí
    port: 5432,              // El puerto por defecto de PostgreSQL
});

module.exports = pool;