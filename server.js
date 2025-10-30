const express = require ('express')
const app = express()
app.listen(3000)

app.use(express.json())
const cadastro = []

app.post("/cadastro", (req,res) => {
    const nome = req.body.nome
    const especie = req.body.especie
    const idade = req.body.idade


    cadastro.push(
        {
            nome,
            especie,
            idade
        }
    )

    app.get("/lista", (req, res) => {
        res.json({
            cadastro
        })
    })
    

    res.json({
        msg:"cadastro feito"
    })
    })