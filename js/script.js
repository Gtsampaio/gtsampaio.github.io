const header = document.querySelector("#cabecalho");
let ultimoScroll = 0;

document.querySelectorAll('#cabecalho a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => {
    const id = link.getAttribute("href");
    const destino = document.querySelector(id);

    if (destino) {
      if (destino.getBoundingClientRect().top > 0) {
        document.documentElement.style.scrollPaddingTop = "0px";
      } else {
        document.documentElement.style.scrollPaddingTop = `${header.offsetHeight}px`;
      }
    }
  });
});

window.addEventListener(
  "scroll",
  () => {
    const scrollAtual = window.scrollY;
    if (scrollAtual <= 0) {
      header.classList.remove("esconder");
      document.documentElement.style.scrollPaddingTop = "0px";
      return;
    }

    if (scrollAtual > ultimoScroll && scrollAtual > header.offsetHeight) {
      header.classList.add("esconder");
      document.documentElement.style.scrollPaddingTop = "0px";
    } else if (scrollAtual < ultimoScroll) {
      header.classList.remove("esconder");
      document.documentElement.style.scrollPaddingTop = `${header.offsetHeight}px`;
    }

    ultimoScroll = scrollAtual;
  },
  { passive: true },
);

document.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", function (e) {
    const destino = this.getAttribute("href");

    if (destino && !destino.startsWith("#") && !destino.startsWith("http")) {
      e.preventDefault();
      setTimeout(() => {
        window.location.href = destino;
      }, 100);
    }
  });
});
