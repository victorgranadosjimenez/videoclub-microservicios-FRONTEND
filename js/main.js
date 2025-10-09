const API_URL = "https://videoclub-microservicios-peliculaservice.onrender.com/peliculas";


// 🔹 Cargar todas las películas
async function cargarPeliculas() {
  const res = await fetch(`${API_URL}/detalles`);
  const peliculas = await res.json();

  const contenedor = document.getElementById("lista-peliculas");
  contenedor.innerHTML = "";

  peliculas.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("card");
    div.innerHTML = `
      <h3>${p.titulo}</h3>
      <p>${p.descripcion || "Sin descripción"}</p>
      <p><b>Duración:</b> ${p.duracion} min</p>
      <p><b>Año:</b> ${p.anyoLanzamiento || "-"}</p>
      <p><b>Categoría:</b> ${p.categoria?.nombre || "Sin categoría"}</p>
      <p><b>Idioma:</b> ${p.idioma?.nombre || "Sin idioma"}</p>
    `;
    contenedor.appendChild(div);
  });
}

// 🔹 Crear nueva película
document.getElementById("form-pelicula").addEventListener("submit", async (e) => {
  e.preventDefault();

  const nueva = {
    titulo: document.getElementById("titulo").value,
    descripcion: document.getElementById("descripcion").value,
    duracion: parseInt(document.getElementById("duracion").value),
    anyoLanzamiento: document.getElementById("anyo").value,
    idIdioma: parseInt(document.getElementById("idIdioma").value),
    categorias: [parseInt(document.getElementById("idCategoria").value)]
  };

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nueva)
  });

  alert("Película guardada ✅");
  cargarPeliculas();
});

cargarPeliculas();
