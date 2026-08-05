const express = require('express');

const app = express();
const port = 3000;

app.use(express.json());

let livros = [
  { id: 1, titulo: 'Dom Casmurro', autor: 'Machado de Assis', disponivel: true },
  { id: 2, titulo: '1984', autor: 'George Orwell', disponivel: true }
];

let nextId = 3;

app.get('/livros', (req, res) => {
  res.json(livros);
});

app.post('/livros', (req, res) => {
  const { titulo, autor } = req.body;

  if (!titulo || typeof titulo !== 'string' || titulo.trim() === '') {
    return res.status(400).json({ message: 'O título é obrigatório.' });
  }

  if (!autor || typeof autor !== 'string' || autor.trim() === '') {
    return res.status(400).json({ message: 'O autor é obrigatório.' });
  }

  const novoLivro = {
    id: nextId++,
    titulo: titulo.trim(),
    autor: autor.trim(),
    disponivel: true
  };

  livros.push(novoLivro);
  return res.status(201).json(novoLivro);
});

app.put('/livros/:id', (req, res) => {
  const id = Number(req.params.id);
  const livro = livros.find((item) => item.id === id);

  if (!livro) {
    return res.status(404).json({ message: 'Livro não encontrado.' });
  }

  const { titulo, autor, disponivel } = req.body;

  if (titulo !== undefined) {
    if (typeof titulo !== 'string' || titulo.trim() === '') {
      return res.status(400).json({ message: 'O título é inválido.' });
    }
    livro.titulo = titulo.trim();
  }

  if (autor !== undefined) {
    if (typeof autor !== 'string' || autor.trim() === '') {
      return res.status(400).json({ message: 'O autor é inválido.' });
    }
    livro.autor = autor.trim();
  }

  if (disponivel !== undefined) {
    if (typeof disponivel !== 'boolean') {
      return res.status(400).json({ message: 'A disponibilidade deve ser true ou false.' });
    }
    livro.disponivel = disponivel;
  }

  return res.json(livro);
});

app.delete('/livros/:id', (req, res) => {
  const id = Number(req.params.id);
  const indice = livros.findIndex((livro) => livro.id === id);

  if (indice === -1) {
    return res.status(404).json({ message: 'Livro não encontrado.' });
  }

  livros.splice(indice, 1);
  return res.status(204).send();
});

app.listen(port, () => {
  console.log(`API de biblioteca rodando em http://localhost:${port}`);
});
