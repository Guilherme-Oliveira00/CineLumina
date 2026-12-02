const moviesGrid = document.getElementById("movies-grid");

const inputHumor = document.getElementById("mood-input");
const botaoBuscar = document.getElementById("search-button");

const apiKey = "077665452da1eba0763242a8a7f01de3";
const url = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=27&language=pt-BR`;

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

console.log("texto:", texto, "| generoId:", generoId);

const url = `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${generoId}&language=pt-BR`;

    try {
        const resposta = await fetch(url);
        const dados = await resposta.json();
        console.log("dados:",dados.results);

        moviesGrid.innerHTML = "";
        dados.results.forEach((filme) => {
        const card = document.createElement("div");
        card.classList.add("movie-card");

        card.innerHTML = `
        <img src="https://image.tmdb.org/t/p/w500${filme.poster_path}" alt="${filme.title}">
        <h3>${filme.title}</h3>
        <p>⭐ ${filme.vote_average.toFixed(1)} / 10</p>
        <p>${filme.overview}</p>
    `;

   
    moviesGrid.appendChild(card);
    });
        
    } catch (error) {
        console.error("Ops, algo deu errado:", error);
    }
}

botaoBuscar.addEventListener("click", () => {
    console.log("clicou");
    buscarFilmes();
});