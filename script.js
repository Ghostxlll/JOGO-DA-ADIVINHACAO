

var botaoReiniciar = document.getElementById("botao-reiniciar");

function reiniciarJogo() {
    numeroAleatorio = Number.parseInt(Math.floor(Math.random() * 100) + 1);
    tentativasRestantes = 10;
    inputNumero.value = "";
    elementoMensagem.textContent = "";
    botaoChutar.disabled = false;
    botaoReiniciar.style.display = "none";
}

botaoReiniciar.addEventListener("click", reiniciarJogo);

var numeroAleatorio = Number.parseInt(Math.floor(Math.random() * 100) + 1);
var tentativasRestantes = 10;
var elementoMensagem = document.getElementById("mensagem")
var botaoChutar = document.getElementById("botao-chutar")
var inputNumero = document.getElementById("numero-chute")


botaoChutar.addEventListener("click", function () {
    var chute = Number(inputNumero.value);

    if (chute < 1 || chute > 100) {
        elementoMensagem.textContent = "Por favor, digite um numero entre 1 e 100";
        return;
    }

    if (chute === numeroAleatorio) {
        elementoMensagem.textContent = "Parabens! Voce venceu!";
        botaoChutar.disabled = true;
        botaoReiniciar.style.display = "inline";
    } else {
        tentativasRestantes--;

        if (tentativasRestantes > 0) {
            var dica = chute > numeroAleatorio ? "menor" : "maior";
            elementoMensagem.textContent = `Você errou! O número correto é ${dica}. Você tem ${tentativasRestantes} tentativas restantes.`;
        } else {
            elementoMensagem.textContent = `Fim de jogo! O número correto era ${numeroAleatorio}.`;
            botaoChutar.disabled = true;
            botaoReiniciar.style.display = "inline";
        }
    }
});

botaoReiniciar.addEventListener("click", reiniciarJogo);