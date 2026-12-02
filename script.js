// ==========================================
// DADOS DOS RESTAURANTES
// ==========================================

const restaurantes = [

    {
        nome: "Sabor da Casa",
        categoria: "brasileira",
        categoriaNome: "Brasileira",
        descricao: "Comida brasileira caseira, feita com ingredientes frescos.",
        distancia: 0.8,
        avaliacao: 4.8,
        emoji: "🍛"
    },

    {
        nome: "Bella Napoli",
        categoria: "italiana",
        categoriaNome: "Italiana",
        descricao: "Massas artesanais e pizzas tradicionais italianas.",
        distancia: 1.2,
        avaliacao: 4.7,
        emoji: "🍝"
    },

    {
        nome: "Sushi House",
        categoria: "japonesa",
        categoriaNome: "Japonesa",
        descricao: "Sushis, sashimis e pratos japoneses preparados na hora.",
        distancia: 1.7,
        avaliacao: 4.9,
        emoji: "🍣"
    },

    {
        nome: "Burger Point",
        categoria: "hamburguer",
        categoriaNome: "Hambúrguer",
        descricao: "Hambúrgueres artesanais com ingredientes selecionados.",
        distancia: 2.1,
        avaliacao: 4.6,
        emoji: "🍔"
    },

    {
        nome: "Pizza Express",
        categoria: "pizza",
        categoriaNome: "Pizza",
        descricao: "Pizzas artesanais com massa fresca e muito sabor.",
        distancia: 2.5,
        avaliacao: 4.8,
        emoji: "🍕"
    },

    {
        nome: "Café Central",
        categoria: "cafe",
        categoriaNome: "Café",
        descricao: "Cafés especiais, bolos e doces em um ambiente agradável.",
        distancia: 3.0,
        avaliacao: 4.5,
        emoji: "☕"
    },

    {
        nome: "Tempero Brasil",
        categoria: "brasileira",
        categoriaNome: "Brasileira",
        descricao: "Pratos típicos brasileiros e opções para toda a família.",
        distancia: 3.4,
        avaliacao: 4.6,
        emoji: "🥘"
    },

    {
        nome: "Tokyo Sushi",
        categoria: "japonesa",
        categoriaNome: "Japonesa",
        descricao: "Culinária japonesa moderna com opções tradicionais.",
        distancia: 4.1,
        avaliacao: 4.7,
        emoji: "🍱"
    }

];


// ==========================================
// MOSTRAR RESTAURANTES
// ==========================================

function mostrarRestaurantes(lista = restaurantes) {

    const container =
        document.getElementById("restaurantes-container");

    const contador =
        document.getElementById("contador");

    container.innerHTML = "";

    contador.textContent =
        `${lista.length} restaurante(s) encontrado(s)`;


    if (lista.length === 0) {

        container.innerHTML = `
            <div class="no-results">
                <h3>😕 Nenhum restaurante encontrado</h3>
                <p>
                    Tente procurar por outro nome ou categoria.
                </p>
            </div>
        `;

        return;
    }


    lista.forEach(restaurante => {

        const card = document.createElement("article");

        card.className = "restaurant-card";


        card.innerHTML = `

            <div class="restaurant-image">
                ${restaurante.emoji}
            </div>

            <div class="card-content">

                <span class="category">
                    ${restaurante.categoriaNome}
                </span>

                <h3>
                    ${restaurante.nome}
                </h3>

                <p class="description">
                    ${restaurante.descricao}
                </p>

                <div class="info">

                    <span>
                        📍 ${restaurante.distancia} km
                    </span>

                    <span class="rating">
                        ⭐ ${restaurante.avaliacao}
                    </span>

                </div>

                <button
                    class="details-button"
                    onclick="verRestaurante('${restaurante.nome}')"
                >
                    Ver restaurante
                </button>

            </div>
        `;


        container.appendChild(card);

    });
}


// ==========================================
// PESQUISA E FILTRO
// ==========================================

function filtrarRestaurantes() {

    const texto =
        document
        .getElementById("pesquisa")
        .value
        .toLowerCase();

    const categoria =
        document
        .getElementById("categoria")
        .value;


    const resultado = restaurantes.filter(restaurante => {

        const correspondeTexto =
            restaurante.nome
            .toLowerCase()
            .includes(texto) ||

            restaurante.descricao
            .toLowerCase()
            .includes(texto);


        const correspondeCategoria =
            categoria === "todos" ||
            restaurante.categoria === categoria;


        return correspondeTexto && correspondeCategoria;

    });


    mostrarRestaurantes(resultado);
}


// ==========================================
// LOCALIZAÇÃO DO CLIENTE
// ==========================================

function obterLocalizacao() {

    const elemento =
        document.getElementById("localizacao");


    if (!navigator.geolocation) {

        elemento.textContent =
            "❌ Seu navegador não suporta geolocalização.";

        return;
    }


    elemento.textContent =
        "⏳ Obtendo sua localização...";


    navigator.geolocation.getCurrentPosition(

        sucessoLocalizacao,

        erroLocalizacao,

        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        }

    );
}


// ==========================================
// LOCALIZAÇÃO OBTIDA
// ==========================================

function sucessoLocalizacao(posicao) {

    const latitude =
        posicao.coords.latitude;

    const longitude =
        posicao.coords.longitude;


    document.getElementById("localizacao").innerHTML =
        `📍 Localização encontrada! 
        <br>
        Latitude: ${latitude.toFixed(5)}
        | Longitude: ${longitude.toFixed(5)}`;


    // Simulação:
    // Em um sistema real, essas coordenadas
    // seriam enviadas para uma API de restaurantes.

    ordenarPorDistancia();


    alert(
        "Localização encontrada! Os restaurantes foram organizados por distância."
    );
}


// ==========================================
// ERRO DE LOCALIZAÇÃO
// ==========================================

function erroLocalizacao(erro) {

    const elemento =
        document.getElementById("localizacao");


    switch (erro.code) {

        case erro.PERMISSION_DENIED:

            elemento.textContent =
                "❌ Você recusou o acesso à localização.";

            break;


        case erro.POSITION_UNAVAILABLE:

            elemento.textContent =
                "❌ Não foi possível encontrar sua localização.";

            break;


        case erro.TIMEOUT:

            elemento.textContent =
                "❌ A localização demorou muito para responder.";

            break;


        default:

            elemento.textContent =
                "❌ Não foi possível obter sua localização.";

    }

}


// ==========================================
// ORDENAR POR DISTÂNCIA
// ==========================================

function ordenarPorDistancia() {

    const ordenados =
        [...restaurantes].sort(
            (a, b) => a.distancia - b.distancia
        );


    mostrarRestaurantes(ordenados);
}


// ==========================================
// BOTÃO DO RESTAURANTE
// ==========================================

function verRestaurante(nome) {

    const restaurante =
        restaurantes.find(
            item => item.nome === nome
        );


    if (!restaurante) return;


    alert(
        `🍴 ${restaurante.nome}\n\n` +
        `Categoria: ${restaurante.categoriaNome}\n` +
        `Avaliação: ⭐ ${restaurante.avaliacao}\n` +
        `Distância: ${restaurante.distancia} km\n\n` +
        `${restaurante.descricao}`
    );

}


// ==========================================
// INICIALIZAÇÃO
// ==========================================

mostrarRestaurantes();