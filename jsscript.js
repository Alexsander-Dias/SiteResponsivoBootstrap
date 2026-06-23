function selecionarImovel(nome, imagem, descricao, valor){

localStorage.setItem("nome", nome);

localStorage.setItem("imagem", imagem);

localStorage.setItem("descricao", descricao);

localStorage.setItem("valor", valor);

window.location.href = "selecionado.html";

}
