const express = require("express");
const fs = require("fs");

const app = express();
const port = 3000;

app.use(express.json());


<<<<<<< HEAD
//http://localhost:3000/saudacao?nome=cristiano 
app.get("/saudacao",(req,res)=>{
    const nome = req.query.nome;

    if (!nome) {
        return res.status(404).json(
            {
                erro: "Nome não informado"
            }
        )
    }
    res.json(
        {
          mensagem: `saudações ${nome}!`
        }

    )
})

app.post("/imc",(req,res) =>{
    const { nome, idade, altura, peso } = req.body;
     
    if(!nome && !idade && !altura && !peso){
        return res.status(404).json({erro: "dados incompletos"})


         const imc = peso / (altura * altura);

        res.json({
            nome,
            idade,
            imc: imc.toFixed(2)
        })

    }

})


app.post("/media",(req,res) => {
    const { nome,nota1,nota2} = req.body
     
    if(!nome ||!nota1 || !nota2){
        return res.status(404).json({erro: "Dados inconpletos"})


         const media = (nota1) + (nota2) /2;

        res.json({
            nome,
            nota1,
            nota2,
            mensagem: media>=7 ? "aprovado":"reprovado",
            media: parseFloat(media)
           
        })
    }
})

//finalzao
app.listen(port,() => {

    console.log(`servidor rodando em http://localhost:${port}`)
})
=======
//http://localhost:3000/saudacao?nome=maria
app.get("/saudacao",(req,res)=>{
    const nome = req.query.nome;
    if(!nome){
        return res.status(404).json(
            {
                erro: "Nome não foi informado"
            }
        )
    }

res.json(
    {
        mensagem: `Saudaçãoes ${nome}`
    }
)
})

app.post("/imc",(req,res) =>{
    const {nome, idade, altura, peso }= req.body;

    if(!nome && !idade && !altura && !peso){
        return res.status(404).json({ erro: "Dados incompletos" })
    }

    const imc = peso / (altura * altura);

    res.json({
        nome,
        idade,
        imc:imc.toFixed(2)
    })
})

//finalzao
app.listen(port,() =>{
    console.log(`servidor rodando em http://localhost:${port}`)
>>>>>>> 277702ede56a28b7393e345e248b1c120880cabd
