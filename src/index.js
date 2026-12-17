const express = require('express');
const equipmentRouter = require('./routes/equipment')
const loansRouter = require("./routes/loans");

const app = express()
var PORT = process.env.PORT || 4000
const debug = true

app.use(express.json())

app.get('/health', (req, res) => {
	res.json({ status: 'ok' })
})

app.use('/api/equipment', equipmentRouter)
app.use('/api/loans', loansRouter);

app.listen(PORT, () => {
    console.log('Serveur demarre sur le port ' + PORT)
    console.log("debug =", debug)
})
