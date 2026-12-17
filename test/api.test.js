const test = require('node:test')
const assert = require('node:assert')

const BASE = 'http://localhost:4000'

async function call(path, options) {
	const res = await fetch(BASE + path, {
		headers: { 'Content-Type': 'application/json' },
		...options,
	})
	let body = null
	try { body = await res.json() } catch (e) {}
	return { status: res.status, body }
}

test('GET /health repond ok', async () => {
	const { status, body } = await call('/health')
	assert.strictEqual(status, 200)
	assert.strictEqual(body.status, 'ok')
})

test('la liste du materiel contient au moins 3 elements', async () => {
	const { status, body } = await call('/api/equipment')
	assert.strictEqual(status, 200)
	assert.ok(body.length >= 3)
})

test('materiel inconnu : erreur 404', async () => {
	const { status } = await call('/api/equipment/9999')
	assert.strictEqual(status, 404)
})

test('pret puis retour d un casque audio', async () => {
	const pret = await call('/api/loans', {
		method: 'POST',
		body: JSON.stringify({ equipmentId: 5, borrower: 'Test' }),
	})
	assert.strictEqual(pret.status, 201)
	const retour = await call('/api/loans/' + pret.body.id + '/return', { method: 'POST' })
	assert.strictEqual(retour.status, 200)
})
