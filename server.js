import express from 'express'

const app = express()
const PORT = 3000

app.use(express.json())

// rosta,
// localhost: 3000/soma?numl=10num2=20
app.get('/soma', (req, res)=> {
    const num1 = Number (req.query.num1)
    const num2 = Number (req.query.num2)
    const soma = num1 + num2
    res
    res.json({resultado: soma})
})

app.delete('/divisao', (req, res)=> {
    const num1 = Number (req.query.num1)
    const num2 = Number (req.query.num2)
    if (num1 == 0 || num2 ==0 )
    res.send("Não é divido por zero")
    const soma = num1 / num2

    res.send(soma)
})

app.put('/multiplicacao/:num1/:num2', (req, res)=> {
    const num1 = Number (req.params.num1)
    const num2 = Number (req.params.num2)
    const multiplicacao = num1 * num2

    res.send(multiplicacao)
})

app.post('/sub', (req, res)=> {
    const num1 = Number (req.body.num1)
    const num2 = Number (req.body.num2)
    const sub = num1 - num2
    res.send(sub)
})



app.listen(PORT, () =>{
    console.log("Exexutando na porta " + PORT)
})