const botao = document.getElementById("ver-aprendizado");
const frase = document.getElementById("aprendizado");

botao.addEventListener("click", () => {
  frase.hidden = !frase.hidden;

  botao.textContent = frase.hidden
    ? "Ver meu aprendizado"
    : "Ocultar meu aprendizado";
});
const enderecoDoSite = 'https://projetopaiixao.vercel.app/';
const imagemQrCode = document.getElementById('qr-site');

const enderecoDaApi =
  'https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=' +
  encodeURIComponent(enderecoDoSite);

imagemQrCode.src = enderecoDaApi;
