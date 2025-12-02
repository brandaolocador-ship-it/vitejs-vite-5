const STORAGE_KEY = "instrutores";

function listar() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function salvar(instrutor) {
  const instrutores = listar();

  instrutor.id = Date.now();
  instrutores.push(instrutor);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(instrutores));
}

function atualizar(id, instrutorAtualizado) {
  const instrutores = listar();

  const index = instrutores.findIndex((i) => i.id === id);

  if (index >= 0) {
    instrutores[index] = { id, ...instrutorAtualizado };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(instrutores));
  }
}

function excluir(id) {
  const instrutores = listar().filter((i) => i.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(instrutores));
}

export default { listar, salvar, atualizar, excluir };
