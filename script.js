const INTERVALO = 3000;

function atualizarTemperatura() {
  let temperatura = 20 + Math.random() * 10;

  const campo = document.getElementById("temperatura");
  campo.textContent = temperatura.toFixed(1) + " °C";
}

function atualizarPressao() {
  let pressao = 1000 + Math.random() * 50;

  const campo = document.getElementById("pressao");
  campo.textContent = pressao.toFixed(1) + " hPa";
}

function atualizarUmidade() {
  let umidade = 40 + Math.random() * 20;

  const campo = document.getElementById("umidade");
  campo.textContent = umidade.toFixed(1) + " %";
}

function atualizarVento() {
  let intensidade = 0 + Math.random() * 10;
  let direcao = Math.floor(Math.random() * 360);

  const campoIntensidade = document.getElementById("int_vento");
  const campoDirecao = document.getElementById("dir_vento");

  campoIntensidade.textContent = intensidade.toFixed(1) + " m/s";
  campoDirecao.textContent = direcao.toFixed(0) + "°";
}

function atualizarChuva() {
    let chuva = Math.random() * 10;

    const campoChuva = document.getElementById("chuva");
    campoChuva.textContent = chuva.toFixed(1) + " mm";
}

function atualizarData() {
  let data = new Date();
  let dataFormatada = data.toLocaleString();

  const campo = document.getElementById("data");
  campo.textContent = dataFormatada;
}

atualizarTemperatura();
setInterval(atualizarTemperatura, INTERVALO);

atualizarPressao();
setInterval(atualizarPressao, INTERVALO);

atualizarUmidade();
setInterval(atualizarUmidade, INTERVALO);

atualizarVento();
setInterval(atualizarVento, INTERVALO);

atualizarChuva();
setInterval(atualizarChuva, INTERVALO);

atualizarData();
setInterval(atualizarData, INTERVALO);