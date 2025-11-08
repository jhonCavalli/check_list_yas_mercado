// 🛒 Checklist com categorias e checkbox colorido
const form = document.getElementById('form-item');
const input = document.getElementById('item-input');
const categoriaSelect = document.getElementById('categoria');
const totalItens = document.getElementById('total-itens');
const itensMarcados = document.getElementById('itens-marcados');
const limparBtn = document.getElementById('limpar-lista');

let listaGeral = {};

// 🔹 Carregar do localStorage
function carregar() {
  const dados = localStorage.getItem('checklist_categorias');
  listaGeral = dados ? JSON.parse(dados) : {
    limpeza: [],
    alimentos: [],
    feira: [],
    higiene: [],
    utilidades: []
  };
  renderizar();
}

// 🔹 Salvar
function salvar() {
  localStorage.setItem('checklist_categorias', JSON.stringify(listaGeral));
}

// 🔹 Adicionar item
form.addEventListener('submit', e => {
  e.preventDefault();
  const nome = input.value.trim();
  const categoria = categoriaSelect.value;
  if (!nome) return;
  const novoItem = { id: Date.now(), nome, marcado: false };
  listaGeral[categoria].push(novoItem);
  salvar();
  renderizar();
  form.reset();
});

// 🔹 Alternar cor do item (verde/vermelho)
function alternar(categoria, id) {
  listaGeral[categoria] = listaGeral[categoria].map(item =>
    item.id === id ? { ...item, marcado: !item.marcado } : item
  );
  salvar();
  renderizar();
}

// 🔹 Remover item
function remover(categoria, id) {
  listaGeral[categoria] = listaGeral[categoria].filter(item => item.id !== id);
  salvar();
  renderizar();
}

// 🔹 Renderizar todas as listas
function renderizar() {
  let total = 0;
  let marcados = 0;

  for (let categoria in listaGeral) {
    const ul = document.querySelector(`#${categoria} .lista`);
    ul.innerHTML = '';

    listaGeral[categoria].forEach(item => {
      total++;
      if (item.marcado) marcados++;

      const li = document.createElement('li');
      li.className = `item ${item.marcado ? 'verde' : 'vermelho'}`;

      const left = document.createElement('div');
      left.className = 'item-left';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = item.marcado;
      checkbox.addEventListener('change', () => alternar(categoria, item.id));

      const label = document.createElement('label');
      label.textContent = item.nome;

      left.appendChild(checkbox);
      left.appendChild(label);

      const del = document.createElement('button');
      del.className = 'icon-btn';
      del.textContent = '🗑️';
      del.addEventListener('click', () => remover(categoria, item.id));

      li.appendChild(left);
      li.appendChild(del);
      ul.appendChild(li);
    });
  }

  totalItens.textContent = total;
  itensMarcados.textContent = marcados;
}

// 🔹 Limpar tudo
limparBtn.addEventListener('click', () => {
  if (confirm('Deseja apagar todas as categorias?')) {
    listaGeral = {
      limpeza: [],
      alimentos: [],
      feira: [],
      higiene: [],
      utilidades: []
    };
    salvar();
    renderizar();
  }
});

carregar();
