const { Pool } = require('pg')

var url = process.env.DATABASE_URL

const pool = new Pool({ connectionString: url.trim() })

module.exports = pool
