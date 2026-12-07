let perfil = "administrador";
let autenticado = true;
let bloqueado = false;
let podeVisualizar;
let podeEditar;
let podeExcluir;

podeVisualizar = autenticado && !bloqueado;
podeEditar = (perfil === "administrador" || perfil === "editor") && autenticado && !bloqueado;
podeExcluir = perfil === "administrador" && autenticado && !bloqueado;
console.log("Perfil:", perfil);
console.log("Autenticado:", autenticado);
console.log("Bloqueado:", bloqueado);
console.log("Pode visualizar:", podeVisualizar);
console.log("Pode editar:", podeEditar);
console.log("Pode excluir:", podeExcluir);