import { series } from "./data.js";

const tableBody = document.querySelector("#series-table tbody")!;
const averageSpan = document.querySelector("#average")! as HTMLSpanElement;
const detailCard = document.querySelector("#detail-card")! as HTMLDivElement;

function loadSeries(): void {
  let totalTemporadas = 0;

  series.forEach(serie => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${serie.id}</td>
      <td>${serie.nombre}</td>
      <td>${serie.canal}</td>
      <td>${serie.temporadas}</td>
    `;
    tableBody.appendChild(row);
    totalTemporadas += serie.temporadas;
  });

  const avg = totalTemporadas / series.length;
  averageSpan.textContent = avg.toFixed(1);

  document.querySelectorAll(".serie-link").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const id = parseInt((e.target as HTMLElement).dataset.id!);
      const serie = series.find((s) => s.id === id);
      if (serie) showSerieDetail(serie);
    });
  });
}

function showSerieDetail(serie: Serie): void {
  detailCard.classList.remove("d-none");
  detailCard.innerHTML = `
    <img src="${serie.poster}" class="card-img-top" alt="${serie.name}">
    <div class="card-body">
      <h5 class="card-title">${serie.name}</h5>
      <p class="card-text">${serie.description}</p>
      <a href="${serie.webpage}" target="_blank" class="btn btn-danger w-100">Visit page</a>
    </div>
  `;
}



loadSeries();