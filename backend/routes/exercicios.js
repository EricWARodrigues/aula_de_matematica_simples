const express = require('express');
const router = express.Router();
const db = require('../data/exercicios.json');

function normalizar(valor) {
  return String(valor).trim().toLowerCase().replace(',', '.');
}

function respostasEquivalentes(respostaAluno, respostaCorreta, tipo) {
  const a = normalizar(respostaAluno);
  const c = normalizar(respostaCorreta);

  if (tipo === 'numerica') {
    const numA = parseFloat(a);
    const numC = parseFloat(c);
    if (!isNaN(numA) && !isNaN(numC)) return numA === numC;
  }

  return a === c;
}

router.post('/verificar', (req, res) => {
  const { aulaId, exercicioId, resposta } = req.body;

  if (!aulaId || !exercicioId || resposta === undefined) {
    return res.status(400).json({ erro: 'Campos obrigatórios: aulaId, exercicioId, resposta.' });
  }

  const aula = db.aulas[aulaId];
  if (!aula) {
    return res.status(404).json({ erro: `Aula "${aulaId}" não encontrada.` });
  }

  const exercicio = aula.exercicios.find(e => e.id === exercicioId);
  if (!exercicio) {
    return res.status(404).json({ erro: `Exercício "${exercicioId}" não encontrado.` });
  }

  const correto = respostasEquivalentes(resposta, exercicio.resposta, exercicio.tipo);

  if (correto) {
    return res.json({ correto: true, mensagem: 'Parabéns! Resposta correta.' });
  }

  return res.json({
    correto: false,
    mensagem: 'Resposta incorreta. Tente novamente.',
    dica: exercicio.dica,
  });
});

router.get('/aulas', (req, res) => {
  const lista = Object.entries(db.aulas).map(([id, aula]) => ({
    id,
    titulo: aula.titulo,
    descricao: aula.descricao,
    totalExercicios: aula.exercicios.length,
  }));
  res.json(lista);
});

router.get('/aulas/:aulaId', (req, res) => {
  const aula = db.aulas[req.params.aulaId];
  if (!aula) {
    return res.status(404).json({ erro: `Aula "${req.params.aulaId}" não encontrada.` });
  }

  const exerciciosSemGabarito = aula.exercicios.map(({ resposta, ...resto }) => resto);

  res.json({
    titulo: aula.titulo,
    descricao: aula.descricao,
    teoria: aula.teoria,
    exemplos: aula.exemplos,
    exercicios: exerciciosSemGabarito,
  });
});

module.exports = router;
