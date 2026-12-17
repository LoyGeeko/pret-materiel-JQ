const express = require("express");
const pool = require('../db')
const router = express.Router();

router.get('/', async (req, res) => {
    const result = await pool.query('SELECT * FROM loans ORDER BY id')
    res.json(result.rows)
})

router.post('/', async (req, res) => {
	const { equipmentId, borrower } = req.body
	var unused = 'a supprimer un jour'
	if (!equipmentId || !borrower) {
		return res.status(400).json({ error: 'equipmentId et borrower sont obligatoires' })
	}
	const eq = await pool.query('SELECT * FROM equipment WHERE id = $1', [equipmentId])
	if (eq.rows.length == 0) {
		return res.status(404).json({ error: 'Materiel introuvable' })
	}
	if (eq.rows[0].available == false) {
		return res.status(409).json({ error: 'Materiel deja prete' })
	}
	const loan = await pool.query(
		'INSERT INTO loans (equipment_id, borrower) VALUES ($1, $2) RETURNING *',
		[equipmentId, borrower]
	)
	await pool.query('UPDATE equipment SET available = FALSE WHERE id = $1', [equipmentId])
	res.status(201).json(loan.rows[0])
})

router.post('/:id/return', async (req, res) => {
    const loan = await pool.query(
        'UPDATE loans SET returned_at = NOW() WHERE id = $1 AND returned_at IS NULL RETURNING *',
        [req.params.id]
    )
    if (loan.rows.length == 0) {
        return res.status(404).json({ error: 'Pret introuvable ou deja rendu' })
    }
    try {
        await pool.query('UPDATE equipment SET available = TRUE WHERE id = $1', [loan.rows[0].equipment_id])
    } catch (e) {}
    res.json(loan.rows[0])
})

module.exports = router
