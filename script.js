// cria algo mais facil de entender
const luz = document.getElementById("luz");
const cordinha = document.getElementById("cordinha");
const texto = document.getElementById("textContent")

// cria uma funcao para o evento de click
cordinha.addEventListener("click", () => {
    // adiciona ou remove a classe acesa
    luz.classList.toggle("acesa");
    // verifica se a luz esta acesa e muda o texto
      if (luz.classList.contains("acesa")) {
        texto.textContent = "turn on";
    } else {
        texto.textContent = "turn off";
    }
});