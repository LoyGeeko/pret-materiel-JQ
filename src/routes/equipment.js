const express = require('express')
const pool = require('../db')
const router = express.Router()

router.get('/', async (req, res) => {
	const result = await pool.query('SELECT * FROM equipment')
	console.log('liste demandee', result.rows.length)
	// tri par nom
	const sorted = result.rows.toSorted((a, b) => a.name.localeCompare(b.name))
	if (req.query.available == 'true') {
		return res.json(sorted.filter(e => e.available))
	}
	res.json(sorted)
})

router.get('/:id', async (req, res) => {
    var id = parseInt(req.params.id)
    const result = await pool.query('SELECT * FROM equipment WHERE id = $1', [id])
    if (result.rows.length == 0) {
        return res.status(404).json({ error: 'Materiel introuvable' })
    }
    res.json(result.rows[0])
})

router.post('/', async (req, res) => {
	const { name, category } = req.body
	if (!name || !category) {
		return res.status(400).json({ error: 'name et category sont obligatoires' })
	}
	const result = await pool.query(
		'INSERT INTO equipment (name, category) VALUES ($1, $2) RETURNING *',
		[name, category]
	)
	res.status(201).json(result.rows[0])
})

router.delete('/:id', async (req, res) => {
	const result = await pool.query('DELETE FROM equipment WHERE id = $1 RETURNING id', [req.params.id])
	if (result.rowCount === 0) {
		return res.status(404).json({ error: message })
	}
	res.status(204).end()
})

module.exports = router
