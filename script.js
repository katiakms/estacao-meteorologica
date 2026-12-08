const INTERVALO = 3000;
const MAXIMO = 20;

function criarGrafico(id, titulo) {
  return new Chart(document.getElementById(id), {
    type: "line",
    data: { labels: [], datasets: [{ label: titulo, data: [] }] }
  });
}

const graficoTemp = criarGrafico("grafico_temp", "Temperatura (°C)");
const graficoPressao = criarGrafico("grafico_pressao", "Pressão (hPa)");
const graficoUmidade = criarGrafico("grafico_umidade", "Umidade (%)");
const graficoIntensidade = criarGrafico("grafico_intensidade", "Intensidade do vento (m/s)");
const graficoDirecao = criarGrafico("grafico_direcao", "Direção do vento (°)");
const graficoChuva = criarGrafico("grafico_chuva", "Precipitação (mm)");

// escreve o valor na tela e coloca no gráfico
function mostrar(id, valor, casas, unidade, grafico, hora) {
  const texto = valor.toFixed(casas);
  document.getElementById(id).textContent = texto + unidade;

  grafico.data.labels.push(hora);
  grafico.data.datasets[0].data.push(Number(texto));

  if (grafico.data.labels.length > MAXIMO) {
    grafico.data.labels.shift();
    grafico.data.datasets[0].data.shift();
  }
  grafico.update();
}

function atualizarTudo() {
  const agora = new Date();
  const hora = agora.toLocaleTimeString("pt-BR");

  mostrar("temperatura", 20 + Math.random() * 10, 1, " °C", graficoTemp, hora);
  mostrar("pressao", 1000 + Math.random() * 50, 1, " hPa", graficoPressao, hora);
  mostrar("umidade", 40 + Math.random() * 20, 1, " %", graficoUmidade, hora);
  mostrar("int_vento", Math.random() * 10, 1, " m/s", graficoIntensidade, hora);
  mostrar("dir_vento", Math.random() * 359, 0, "°", graficoDirecao, hora);
  mostrar("chuva", Math.random() * 10, 1, " mm", graficoChuva, hora);

  document.getElementById("data").textContent = agora.toLocaleString("pt-BR");
}

atualizarTudo();
setInterval(atualizarTudo, INTERVALO);