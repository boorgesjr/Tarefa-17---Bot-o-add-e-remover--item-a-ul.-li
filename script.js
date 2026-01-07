// Seleção dos elementos do DOM
const listaFrutas = document.getElementById("listaFrutas");
const inputFruta = document.getElementById("inputFruta");
const btnAdicionar = document.getElementById("btnAdicionar");
const btnRemover = document.getElementById("btnRemover");

// Função para adicionar uma fruta à lista
function adicionarFruta() {
    const nomeFruta = inputFruta.value.trim();

    // Verifica se o input não está vazio
    if (nomeFruta !== "") {
        // Cria um novo <li>
        const li = document.createElement("li");
        li.textContent = nomeFruta;

        // Adiciona o <li> à <ul>
        listaFrutas.appendChild(li);

        // Limpa o campo de texto
        inputFruta.value = "";

        // Mensagem no console
        console.log(`Fruta adicionada: ${nomeFruta}`);
    } 
    else {
        console.log("Nenhuma fruta foi adicionada (input vazio).");
    }
}

// Função para remover a última fruta da lista
function removerUltimaFruta() {
    const ultimoItem = listaFrutas.lastElementChild;

    // Verifica se existe algum <li> na lista
    if (ultimoItem) {
        const nomeRemovido = ultimoItem.textContent;
        listaFrutas.removeChild(ultimoItem);

        // Mensagem no console
        console.log(`Fruta removida: ${nomeRemovido}`);
    } else {
        console.log("Não há frutas para remover.");
    }
}

// Liga os botões às funções
btnAdicionar.addEventListener("click", adicionarFruta);
btnRemover.addEventListener("click", removerUltimaFruta);
