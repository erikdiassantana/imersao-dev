const cardContainer = document.querySelector(".card-container");
const campoBusca = document.querySelector("#campo-busca");
let dados = [];

async function IniciarBusca() {
    // Se os dados ainda não foram carregados, busca do JSON.
    if (dados.length === 0) {
        try {
            const resposta = await fetch("data.json");
            dados = await resposta.json();
        } catch (error) {
            console.error("Erro ao buscar os dados:", error);
            return; // Interrompe a execução se houver erro
        }
    }

    const termoBuscado = campoBusca.value.toLowerCase();

    const resultados = dados.filter(dado => 
        dado.nome.toLowerCase().includes(termoBuscado) || 
        dado.descricao.toLowerCase().includes(termoBuscado)
    );

    renderizarCards(resultados);
}

function renderizarCards(items) {
    cardContainer.innerHTML = ''; // Limpa os resultados anteriores
    for (const item of items) {
        const article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
            <h2>${item.nome}</h2>
            <p><strong>Ano de criação:</strong> ${item.data_criacao}</p>
            <p>${item.descricao}</p>
            <a href="${item.link}" target="_blank">Saiba mais</a>
        `;
        cardContainer.appendChild(article);
    }
}
