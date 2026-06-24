const API_URL = 'http://localhost:3001/api';

const ICONES = {
  'adicao-subtracao':     '➕',
  'multiplicacao-divisao':'✖️',
  'fracoes':             '½',
  'porcentagem':         '%',
  'geometria':           '📐',
  'equacoes':            '🔢',
};

async function carregarAulas() {
  const container = document.getElementById('lista-aulas');

  try {
    const res = await fetch(`${API_URL}/aulas`);
    if (!res.ok) throw new Error('Erro ao buscar aulas.');
    const aulas = await res.json();
    renderizarAulas(aulas, container);
  } catch {
    container.innerHTML = '<p class="estado erro">Não foi possível carregar as aulas. Verifique se o servidor está rodando.</p>';
  }
}

function renderizarAulas(aulas, container) {
  if (!aulas.length) {
    container.innerHTML = '<p class="estado">Nenhuma aula disponível no momento.</p>';
    return;
  }

  const grid = document.createElement('div');
  grid.className = 'aulas-grid';

  aulas.forEach(aula => {
    const icone = ICONES[aula.id] || '📚';
    const card = document.createElement('a');
    card.className = 'aula-card';
    card.href = `aula.html?id=${aula.id}`;
    card.innerHTML = `
      <div class="icon">${icone}</div>
      <h2>${aula.titulo}</h2>
      <p>${aula.descricao}</p>
      <span class="badge">${aula.totalExercicios} exercícios</span>
    `;
    grid.appendChild(card);
  });

  container.innerHTML = '';
  container.appendChild(grid);
}

carregarAulas();
