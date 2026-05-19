// 2-) Faça um Programa que leia um número e exiba o dia correspondente da semana. Use a seguinte
// correspondência: 1 – Domingo, 2 – segunda-feira, 3 – terça-feira, assim por diante, se digitar outro valor
// deve aparecer “Valor inválido!”.
const express = require("express");
const router = express.Router();

router.get("/", (req,res)=>{
    res.render("pages/index", {resultado:null})
})

router.post("/classificar", (req,res)=>{
    let resultado = parseInt(req.body.numero)

    switch(resultado){
        case 0 :
            resultado = "Domingo"
            break
            case 1 :
               resultado = "Segunda"
                break
                case 2 :
                   resultado = "Terça"
                    break
                    case 3:
                       resultado = "Quarta"
                        break
                        case 4:
                           resultado = "Quinta"
                            break
                            case 5:
                               resultado= "Sexta"
                                break
                                case 6:
                                   resultado="Sábado"
                                    break
                                    default:
                                       resultado = "Valor Inválido"
    }
   
    
    let objJson = {"dia":resultado}

    res.render("pages/index", {"resultado":objJson})


})


module.exports = router;