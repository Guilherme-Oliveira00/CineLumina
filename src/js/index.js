const moviesGrid = document.getElementById("movies-grid");
const inputHumor = document.getElementById("mood-input");
const botaoBuscar = document.getElementById("search-button");

const apiKey = "077665452da1eba0763242a8a7f01de3";

const buscarFilmes = async () => {
    const texto = inputHumor.value.toLowerCase();
    let generoId = "";

    if (texto.includes("terror") || texto.includes("susto") || texto.includes("medo")) {
        generoId = 27;
    } else if (texto.includes("comédia") || texto.includes("comedia") || texto.includes("engraçado")) {
        generoId = 35;
    } else if (texto.includes("ação") || texto.includes("acao")) {
        generoId = 28;
    } else if (texto.includes("romance") || texto.includes("amor")) {
        generoId = 10749;
    } else if (texto.includes("suspense") || texto.includes("thriller")) {
        generoId = 53;
    }

    const pagina = Math.floor(Math.random() * 5) + 1;
    const url = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${generoId}&language=pt-BR&page=${pagina}`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();

        moviesGrid.innerHTML = "";

        dados.results.forEach(async (filme) => {
            const card = document.createElement("div");
            card.classList.add("movie-card");

            let plataformasTexto = "Streaming não informado";

            try {
                const provUrl = `https://api.themoviedb.org/3/movie/${filme.id}/watch/providers?api_key=${apiKey}`;
                const provResposta = await fetch(provUrl);
                const provDados = await provResposta.json();

                const br = provDados.results?.BR;
                const streaming = br?.flatrate || br?.rent || br?.buy;

                if (streaming && streaming.length > 0) {
                    const nomes = streaming.map((item) => item.provider_name);
                    plataformasTexto = nomes.join(", ");
                }
            } catch (erroPlataforma) {
                plataformasTexto = "Não foi possível consultar";
            }

            card.innerHTML = `
                <img src="https://image.tmdb.org/t/p/w500${filme.poster_path}" alt="${filme.title}">
                <h3>${filme.title}</h3>
                <p>⭐ ${filme.vote_average.toFixed(1)} / 10</p>
                <p><strong>Onde ver:</strong> ${plataformasTexto}</p>
                <p>${filme.overview}</p>
            `;

            moviesGrid.appendChild(card);
        });
    } catch (error) {
        console.error("Ops, algo deu errado:", error);
    }
};

botaoBuscar.addEventListener("click", () => {
    buscarFilmes();
});

inputHumor.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        buscarFilmes();
    }
});