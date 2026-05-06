const botoes = document.querySelectorAll(".botao");
const textos = document.querySelectorAll(".aba-conteudo");
const contadores = document.querySelectorAll(".contador");

// Datas para cada um dos objetivos (ajustadas para datas futuras)
const tempos = [
  new Date("2024-12-31T00:00:00"),
  new Date("2024-11-15T00:00:00"),
  new Date("2024-10-10T00:00:00"),
  new Date("2024-12-20T00:00:00")
];

// Lógica das Abas - Troca de abas ao clicar
for (let i = 0; i < botoes.length; i++) {
  botoes[i].onclick = function () {
    for (let j = 0; j < botoes.length; j++) {
      botoes[j].classList.remove("ativo");
      textos[j].classList.remove("ativo");
    }
    botoes[i].classList.add("ativo");
    textos[i].classList.add("ativo");
  };
}

// Função para calcular o tempo e formatar com 2 dígitos (ex: 05 em vez de 5)
function calculaTempo(tempoObjetivo) {
  let tempoAtual = new Date();
  let tempoFinal = tempoObjetivo - tempoAtual;

  if (tempoFinal < 0) return "Prazo encerrado";

  let segundos = Math.floor(tempoFinal / 1000);
  let minutos = Math.floor(segundos / 60);
  let horas = Math.floor(minutos / 60);
  let dias = Math.floor(horas / 24);

  segundos %= 60;
  minutos %= 60;
  horas %= 24;

  // Formatação para sempre ter dois dígitos nos números
  let segFormatado = segundos < 10 ? "0" + segundos : segundos;
  let minFormatado = minutos < 10 ? "0" + minutos : minutos;
  let horFormatado = horas < 10 ? "0" + horas : horas;

  return `${dias} dias ${horFormatado}:${minFormatado}:${segFormatado}`;
}

// Função que percorre os contadores da tela e atualiza o texto
function atualizaCronometro() {
  for (let i = 0; i < contadores.length; i++) {
    contadores[i].textContent = calculaTempo(tempos[i]);
  }
}

// Inicia a atualização automática a cada 1 segundo
setInterval(atualizaCronometro, 1000);

// Chamada imediata para não exibir o campo vazio ao carregar a página
atualizaCronometro();
