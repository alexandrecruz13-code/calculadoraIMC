let peso = document.getElementById('peso');
let altura = document.getElementById('altura');
let resultado = document.getElementById('resultado');
let botao = document.getElementById('botao');

let classificacao =" ";

botao.oneclick = () => {let imc = Number(peso.value) / (altura.value*alturavalue)}
let imc = Number(peso.value) / Number(altura.value*altura.value)
if(mc < 18.5)({
    classificacao = "baixo peso"
}else if ((imc > 18.5) && (imc <= 24.9)){
    classificacao = "peso normal"
}
else if ((imc > 25) && (imc <= 29.9)){
    classificacao = "sobrepeso"
}
else if ((imc > 30) && (imc <= 34.9)){
    classificacao = "obesidade 1"
}
else if ((imc > 35) && (imc <= 39.9)){
    classificacao = "sobrepeso 2"
}else {
    classificacao = "obesidade 3"
}
resultado.innertext = `seu tmc é ${imc} \ classificaçao : ${classificacao}`
)