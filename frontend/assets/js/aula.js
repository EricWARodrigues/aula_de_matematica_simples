const API_URL = 'http://localhost:3001/api';
const MAX_TENTATIVAS = 2;

const ORDEM_AULAS = [
  'adicao-subtracao',
  'multiplicacao-divisao',
  'fracoes',
  'porcentagem',
  'geometria',
  'equacoes',
];

const LETRAS = ['A', 'B', 'C', 'D'];

let aulaId = '';
let totalExercicios = 0;
let acertos = 0;
let exerciciosConcluidos = 0;

function getAulaId() {
  return new URLSearchParams(window.location.search).get('id');
}

async function carregarAula() {
  aulaId = getAulaId();
  const container = document.getElementById('conteudo-aula');

  if (!aulaId) {
    container.innerHTML = '<p class="estado erro">Nenhuma aula selecionada. <a href="index.html">Voltar para home</a></p>';
    return;
  }

  try {
    const res = await fetch(`${API_URL}/aulas/${aulaId}`);
    if (!res.ok) throw new Error();
    const aula = await res.json();
    document.title = `${aula.titulo} — MatemáticaFácil`;
    renderizarAula(aula, container);
  } catch {
    container.innerHTML = '<p class="estado erro">Não foi possível carregar a aula. <a href="index.html">Voltar para home</a></p>';
  }
}

function renderizarAula(aula, container) {
  const indiceAtual = ORDEM_AULAS.indexOf(aulaId);
  const anteriorId = indiceAtual > 0 ? ORDEM_AULAS[indiceAtual - 1] : null;
  const proximoId  = indiceAtual < ORDEM_AULAS.length - 1 ? ORDEM_AULAS[indiceAtual + 1] : null;

  totalExercicios = aula.exercicios.length;

  container.innerHTML = `
    <div class="aula-header">
      <a href="index.html" class="voltar">← Todas as aulas</a>
      <h1>${aula.titulo}</h1>
    </div>

    <section class="secao" id="secao-teoria">
      <h2>📖 Teoria</h2>
      <p>${aula.teoria}</p>
    </section>

    <section class="secao" id="secao-exemplos">
      <h2>💡 Exemplos</h2>
      <ul class="exemplos-lista">
        ${aula.exemplos.map(e => `<li>${e}</li>`).join('')}
      </ul>
    </section>

    <section class="secao" id="secao-exercicios">
      <h2>✏️ Exercícios</h2>
      <div id="lista-exercicios"></div>
      <div class="placar" id="placar">
        <h3>Parabéns, você terminou!</h3>
        <div class="pontos" id="placar-pontos"></div>
        <p id="placar-mensagem"></p>
        <button class="btn-refazer" onclick="location.reload()">Refazer exercícios</button>
      </div>
    </section>

    <nav class="nav-aulas">
      <a href="${anteriorId ? `aula.html?id=${anteriorId}` : '#'}"
         class="nav-btn ${anteriorId ? '' : 'invisivel'}">
        ← Aula anterior
      </a>
      <a href="${proximoId ? `aula.html?id=${proximoId}` : '#'}"
         class="nav-btn ${proximoId ? '' : 'invisivel'}">
        Próxima aula →
      </a>
    </nav>
  `;

  const listaEl = document.getElementById('lista-exercicios');
  aula.exercicios.forEach((ex, i) => {
    listaEl.appendChild(criarExercicio(ex, i));
  });
}

function criarExercicio(ex, indice) {
  const wrapper = document.createElement('div');
  wrapper.className = 'exercicio';
  wrapper.id = `exercicio-${ex.id}`;
  wrapper.dataset.tentativas = '0';
  wrapper.dataset.concluido = 'false';

  let controleHTML = '';

  if (ex.tipo === 'multipla-escolha') {
    const botoesHTML = ex.alternativas.map((alt, i) => `
      <button class="alternativa-btn" data-valor="${alt}" onclick="selecionarAlternativa(this, '${ex.id}')">
        <span class="alternativa-letra">${LETRAS[i]}</span>
        ${alt}
      </button>
    `).join('');
    controleHTML = `<div class="alternativas" id="alternativas-${ex.id}">${botoesHTML}</div>`;

  } else if (ex.tipo === 'verdadeiro-falso') {
    controleHTML = `
      <div class="verdadeiro-falso" id="vf-${ex.id}">
        <button class="vf-btn" data-valor="verdadeiro" onclick="selecionarVF(this, '${ex.id}')">✅ Verdadeiro</button>
        <button class="vf-btn" data-valor="falso"      onclick="selecionarVF(this, '${ex.id}')">❌ Falso</button>
      </div>
    `;

  } else {
    controleHTML = `
      <div class="input-numerico">
        <input class="input-resposta" type="text" id="input-${ex.id}"
               placeholder="Digite sua resposta..."
               onkeydown="if(event.key==='Enter') verificar('${ex.id}')" />
      </div>
    `;
  }

  wrapper.innerHTML = `
    <div class="exercicio-numero">Exercício ${indice + 1}</div>
    <div class="exercicio-enunciado">${ex.enunciado}</div>
    ${controleHTML}
    <button class="btn-verificar" id="btn-${ex.id}" onclick="verificar('${ex.id}')">Verificar</button>
    <div class="feedback" id="feedback-${ex.id}"></div>
    <div class="dica"     id="dica-${ex.id}"></div>
  `;

  return wrapper;
}

function selecionarAlternativa(btn, exercicioId) {
  const container = document.getElementById(`alternativas-${exercicioId}`);
  container.querySelectorAll('.alternativa-btn').forEach(b => {
    b.classList.remove('selecionada');
    b.querySelector('.alternativa-letra').style.background = '';
    b.querySelector('.alternativa-letra').style.color = '';
  });
  btn.classList.add('selecionada');
}

function selecionarVF(btn, exercicioId) {
  const container = document.getElementById(`vf-${exercicioId}`);
  container.querySelectorAll('.vf-btn').forEach(b => b.classList.remove('selecionada'));
  btn.classList.add('selecionada');
}

function getResposta(exercicioId) {
  const wrapper = document.getElementById(`exercicio-${exercicioId}`);

  const alternativaSel = wrapper.querySelector('.alternativa-btn.selecionada');
  if (alternativaSel) return alternativaSel.dataset.valor;

  const vfSel = wrapper.querySelector('.vf-btn.selecionada');
  if (vfSel) return vfSel.dataset.valor;

  const input = document.getElementById(`input-${exercicioId}`);
  if (input) return input.value.trim();

  return null;
}

async function verificar(exercicioId) {
  const wrapper   = document.getElementById(`exercicio-${exercicioId}`);
  const feedbackEl = document.getElementById(`feedback-${exercicioId}`);
  const dicaEl    = document.getElementById(`dica-${exercicioId}`);
  const btnEl     = document.getElementById(`btn-${exercicioId}`);

  if (wrapper.dataset.concluido === 'true') return;

  const resposta = getResposta(exercicioId);
  if (!resposta) {
    feedbackEl.textContent = 'Selecione ou preencha uma resposta antes de verificar.';
    feedbackEl.className = 'feedback visivel errado';
    return;
  }

  btnEl.disabled = true;

  try {
    const res = await fetch(`${API_URL}/verificar`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ aulaId, exercicioId, resposta }),
    });

    const dados = await res.json();
    const tentativas = parseInt(wrapper.dataset.tentativas) + 1;
    wrapper.dataset.tentativas = tentativas;

    if (dados.correto) {
      feedbackEl.textContent = '✅ ' + dados.mensagem;
      feedbackEl.className = 'feedback visivel correto';
      wrapper.classList.add('correto');
      wrapper.dataset.concluido = 'true';
      desabilitarControles(wrapper);
      acertos++;
      exerciciosConcluidos++;
      verificarConclusao();
    } else {
      feedbackEl.textContent = '❌ ' + dados.mensagem;
      feedbackEl.className = 'feedback visivel errado';
      wrapper.classList.add('errado');

      if (tentativas >= MAX_TENTATIVAS && dados.dica) {
        dicaEl.textContent = '💡 Dica: ' + dados.dica;
        dicaEl.className = 'dica visivel';
        wrapper.dataset.concluido = 'true';
        desabilitarControles(wrapper);
        exerciciosConcluidos++;
        verificarConclusao();
      } else {
        btnEl.disabled = false;
      }
    }
  } catch {
    feedbackEl.textContent = 'Erro de conexão. Verifique se o servidor está rodando.';
    feedbackEl.className = 'feedback visivel errado';
    btnEl.disabled = false;
  }
}

function desabilitarControles(wrapper) {
  wrapper.querySelectorAll('button:not(.btn-refazer)').forEach(b => b.disabled = true);
  const input = wrapper.querySelector('.input-resposta');
  if (input) input.disabled = true;
}

function verificarConclusao() {
  if (exerciciosConcluidos < totalExercicios) return;

  const placar   = document.getElementById('placar');
  const pontosEl = document.getElementById('placar-pontos');
  const msgEl    = document.getElementById('placar-mensagem');

  pontosEl.textContent = `${acertos} / ${totalExercicios}`;

  const pct = Math.round((acertos / totalExercicios) * 100);
  if (pct === 100)     msgEl.textContent = 'Perfeito! Você acertou tudo! 🏆';
  else if (pct >= 70)  msgEl.textContent = 'Muito bem! Continue assim! 😊';
  else if (pct >= 50)  msgEl.textContent = 'Bom esforço! Revise a teoria e tente de novo. 📖';
  else                 msgEl.textContent = 'Não desanime! Releia a aula e refaça os exercícios. 💪';

  placar.classList.add('visivel');
  placar.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

carregarAula();
