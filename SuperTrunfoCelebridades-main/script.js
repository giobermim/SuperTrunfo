// tocar áudio de forma confiável
function playAudio(id) {
  const audio = document.getElementById(id);
  audio.pause();
  audio.currentTime = 0;
  audio.play();
}

// Cartas (número = arquivo da imagem)
    const cartas = [
      { pos:"01", nome:"Kendrick Lamar", carreira:21, voz:5, danca:3, fama:9, moda:7 },
      { pos:"02", nome:"Billie Eilish", carreira:10, voz:9, danca:7, fama:8, moda:8 },
      { pos:"03", nome:"Olivia Rodrigo", carreira:5, voz:7, danca:6, fama:7, moda:5 },
      { pos:"04", nome:"Frank Ocean", carreira:14, voz:9, danca:3, fama:4, moda:8 },
      { pos:"05", nome:"Sabrina Carpenter", carreira:11, voz:7, danca:8, fama:7, moda:6 },
      { pos:"06", nome:"Avril Lavigne", carreira:23, voz:7, danca:5, fama:6, moda:7 },
      { pos:"07", nome:"Ariana Grande", carreira:14, voz:10, danca:8, fama:10, moda:8 },
      { pos:"08", nome:"Eminem", carreira:29, voz:6, danca:3, fama:9, moda:5 },
      { pos:"09", nome:"Tyler, The Creator", carreira:16, voz:7, danca:5, fama:7, moda:9 },
      { pos:"10", nome:"Kali Uchis", carreira:13, voz:8, danca:6, fama:4, moda:7 },
      { pos:"11", nome:"Rihanna", carreira:20, voz:10, danca:9, fama:10, moda:10 },
      { pos:"12", nome:"Beyoncé", carreira:28, voz:10, danca:10, fama:10, moda:9 },
      { pos:"13", nome:"Travis Scott", carreira:12, voz:3, danca:5, fama:7, moda:6 },
      { pos:"14", nome:"Lady Gaga", carreira:17, voz:10, danca:8, fama:10, moda:8 },
      { pos:"15", nome:"Bruno Mars", carreira:15, voz:10, danca:10, fama:9, moda:6 }
    ];

    let minhaCarta, cartaBot, atributoEscolhido = null;
    let pontosJogador = 0, pontosBot = 0;
    const pontosParaVencer = 7;
    let fase = 'escolha'; // 'escolha' | 'comparacao'

    // telas
    function startGame(){
  document.getElementById('startScreen').style.display = 'none';
  document.getElementById('gameScreen').style.display = 'block';
  resetGame();

  // inicia música de fundo em loop
  const audioFundo = document.getElementById('audioFundo');
  audioFundo.volume = 0.4; // opcional
  audioFundo.play();
}
   //volta para o inicio
    function backToStart(){
  document.getElementById('gameScreen').style.display = 'none';
  document.getElementById('startScreen').style.display = 'block';
  resetGame();

  // parar música de fundo
  const audioFundo = document.getElementById('audioFundo');
  audioFundo.pause();
  audioFundo.currentTime = 0;
}

    // resetar
    function resetGame(){
      pontosJogador = 0;
      pontosBot = 0;
      esconderMensagem();
      atualizarPlacar();
      novaRodada();
    }
    //embaalhar
    function embaralhar(lista){
      const copia = [...lista];
      for(let i=copia.length-1;i>0;i--){
        const r = Math.floor(Math.random()*(i+1));
        [copia[i],copia[r]] = [copia[r],copia[i]];
      }
      return copia;
    }
 //rodada nova
    function novaRodada(){
      const baralho = embaralhar(cartas);
      minhaCarta = baralho[0];
      cartaBot = baralho[1];
      atributoEscolhido = null;
      fase = 'escolha';
      mostrarCartaJogador();
      ocultarCartaBot();
      atualizarBotoes();
    }
     //gerar imagem
    function gerarImagem(carta){
      const num = Number(carta.pos);
      return `<img src="img/${num}.png" alt="${carta.nome}" class="card-image">`;
    }
     //mostrar a carta
    function mostrarCartaJogador(){
      const area = document.getElementById('playerCard');
      area.innerHTML = `
        <div class="card-header">
          <div class="card-rank">${minhaCarta.pos}</div>
          <div class="card-name">${minhaCarta.nome}</div>
        </div>
        ${gerarImagem(minhaCarta)}
        <div class="card-stats">
          ${linhaAtributo('carreira','Tempo de carreira',minhaCarta.carreira)}
          ${linhaAtributo('voz','Voz',minhaCarta.voz)}
          ${linhaAtributo('danca','Dança',minhaCarta.danca)}
          ${linhaAtributo('fama','Fama',minhaCarta.fama)}
          ${linhaAtributo('moda','Moda',minhaCarta.moda)}
        </div>
      `;
    }

    function linhaAtributo(chave, label, valor){
      return `
        <div class="stat-row selectable" onclick="selecionarAtributo('${chave}', this)">
          <input type="radio" name="stat" value="${chave}" class="radio-input">
          <span class="stat-label">${label}</span>
          <span class="stat-value">${valor}</span>
        </div>
      `;
    }

    function mostrarCartaBot(){
      const area = document.getElementById('botCard');
      area.innerHTML = `
        <div class="card-header">
          <div class="card-rank">${cartaBot.pos}</div>
          <div class="card-name">${cartaBot.nome}</div>
        </div>
        ${gerarImagem(cartaBot)}
        <div class="card-stats">
          <div class="stat-row"><span class="stat-label">Tempo de carreira</span><span class="stat-value">${cartaBot.carreira}</span></div>
          <div class="stat-row"><span class="stat-label">Voz</span><span class="stat-value">${cartaBot.voz}</span></div>
          <div class="stat-row"><span class="stat-label">Dança</span><span class="stat-value">${cartaBot.danca}</span></div>
          <div class="stat-row"><span class="stat-label">Fama</span><span class="stat-value">${cartaBot.fama}</span></div>
          <div class="stat-row"><span class="stat-label">Moda</span><span class="stat-value">${cartaBot.moda}</span></div>
        </div>
      `;
    }

    function ocultarCartaBot(){
      document.getElementById('botCard').innerHTML = `
        <div class="bot-card-hidden">
          <div>
            <div style="font-size:3em; margin-bottom:10px;">🎴</div>
            <div>Carta do Bot</div>
            <div style="font-size:.8em; margin-top:10px; opacity:.8;">Faça sua jogada primeiro!</div>
          </div>
        </div>
      `;
    }

    function selecionarAtributo(chave, el){
      if(fase !== 'escolha') return;
      atributoEscolhido = chave;
      el.querySelector('input').checked = true;
      document.querySelectorAll('.stat-row.selectable').forEach(r=>r.classList.remove('selected'));
      el.classList.add('selected');
      atualizarBotoes();
    }

    function compareStats(){
  if(!atributoEscolhido || fase !== 'escolha') return;

  fase = 'comparacao';
  mostrarCartaBot();

  const vJog = minhaCarta[atributoEscolhido];
  const vBot = cartaBot[atributoEscolhido];
  let texto, classe;

  if(vJog > vBot){
    pontosJogador++;
    texto = `🎉 Você ganhou! ${vJog} vs ${vBot}`;
    classe = 'winner';
    playAudio('audioAcerto');
  } else if(vBot > vJog){
    pontosBot++;
    texto = `😢 Você perdeu! ${vJog} vs ${vBot}`;
    classe = 'loser';
    playAudio('audioErro');
  } else {
    texto = `🤝 Empate! ${vJog} vs ${vBot}`;
    classe = 'tie';
  }

  mostrarMensagem(texto, classe);
  atualizarPlacar();

  if(pontosJogador >= pontosParaVencer || pontosBot >= pontosParaVencer){
    setTimeout(finalizarJogo, 2000);
  } else {
    atualizarBotoes();
  }
}

function finalizarJogo(){
  if(pontosJogador >= pontosParaVencer){
    mostrarMensagem(`🏆 Parabéns! Você venceu por ${pontosJogador} x ${pontosBot}`,'game-over');
    playAudio('audioVitoria');
  } else {
    mostrarMensagem(`🤖 O bot venceu por ${pontosBot} x ${pontosJogador}`,'game-over');
    playAudio('audioDerrota');
  }

  document.getElementById('compareBtn').style.display = 'none';
  document.getElementById('nextRoundBtn').style.display = 'none';
}

function mostrarMensagem(txt, tipo){
      const m = document.getElementById('message');
      m.textContent = txt;
      m.className = `message ${tipo}`;
      m.style.display = 'block';
    }

    function esconderMensagem(){
      document.getElementById('message').style.display = 'none';
    }

    function atualizarPlacar(){
      document.getElementById('playerScore').textContent = pontosJogador;
      document.getElementById('botScore').textContent = pontosBot;
    }

    function atualizarBotoes(){
      const btnC = document.getElementById('compareBtn');
      const btnN = document.getElementById('nextRoundBtn');

      if(fase === 'escolha'){
        btnC.disabled = !atributoEscolhido;
        btnC.style.display = 'inline-block';
        btnN.style.display = 'none';
      } else if(fase === 'comparacao' && pontosJogador < pontosParaVencer && pontosBot < pontosParaVencer){
        btnC.style.display = 'none';
        btnN.style.display = 'inline-block';
      }
    }

    function nextRound(){
      if(pontosJogador >= pontosParaVencer || pontosBot >= pontosParaVencer){
        resetGame();
        return;
      }
      esconderMensagem();
      novaRodada();
    }