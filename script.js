let pontos = 0;
let respostaCorreta = '';

// Função onde o código chama a API
async function novaRodada() {
  document.getElementById('mensagem').textContent = '';
  
  // Gera 4 IDs aleatórios entre 1 e 200
  const ids = Array.from({ length: 4 }, () => Math.floor(Math.random() * 200) + 1);
  
  const resposta = await fetch(`https://rickandmortyapi.com/api/character/${ids.join(',')}`);
  const personagens = await resposta.json();

  // Escolhe um dos 4 como a resposta certa
  const escolhido = personagens[Math.floor(Math.random() * personagens.length)];
  respostaCorreta = escolhido.name;

  document.getElementById('foto-personagem').src = escolhido.image;

  const divOpcoes = document.getElementById('opcoes');
  divOpcoes.innerHTML = '';

  personagens.forEach(p => {
    const btn = document.createElement('button');
    btn.textContent = p.name;
    btn.onclick = () => verificarResposta(p.name);
    divOpcoes.appendChild(btn);
  });
}

function verificarResposta(nomeEscolhido) {
  const msg = document.getElementById('mensagem');
  if (nomeEscolhido === respostaCorreta) {
    pontos++;
    document.getElementById('pontos').textContent = pontos;
    msg.textContent = 'Acertou!';
    msg.style.color = '#97ce4c';
  } else {
    msg.textContent = `Errou! Era ${respostaCorreta}.`;
    msg.style.color = '#ff6b6b';
  }
  setTimeout(novaRodada, 1500);
}

novaRodada();