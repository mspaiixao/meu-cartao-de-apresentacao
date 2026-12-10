const botao = document.getElementById("ver-aprendizado");
const frase = document.getElementById("aprendizado");

botao.addEventListener("click", () => {
  frase.hidden = !frase.hidden;

  botao.textContent = frase.hidden
    ? "Ver meu aprendizado"
    : "Ocultar meu aprendizado";
});
