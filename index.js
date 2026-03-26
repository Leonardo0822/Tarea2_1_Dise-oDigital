//import { createserver } from 'node:http'
import express from 'express'
import eventoDeportivoRouter from './src/routes/eventodeportivo.routes.js'


const app = express()
const PORT = 2000

app.use(express.json())

//aqui, se define el punto de entrada (endpoint) "/movies"
app.use('/eventosDeportivos', eventoDeportivoRouter)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
})