// Mostrar / esconder imagens
function mostrarImagem() {
  const areas = document.querySelectorAll(".area-imagens");

  areas.forEach(area => {
    area.style.display =
      area.style.display === "none" ? "flex" : "none";
  });
}

// Botão voltar ao topo
const btnTopo = document.getElementById("btnTopo");

window.addEventListener("scroll", () => {
  if (document.documentElement.scrollTop > 100) {
    btnTopo.style.display = "block";
  } else {
    btnTopo.style.display = "none";
  }
});

btnTopo.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
