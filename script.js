var tela = document.getElementById('resultado').innerHTML

function insert(num) {

    tela = document.getElementById('resultado').innerHTML = tela + num

}
function clean() {
    tela = document.getElementById('resultado').innerHTML = ""
}

function back() {
    tela = document.getElementById('resultado').innerHTML = tela.substring(0, tela.length - 1)
}

function calcular() {
    if (tela) {
        document.getElementById('resultado').innerHTML = eval(tela)
    }
    else{
        document.getElementById('resultado').innerHTML = "Nada..."
    }

}