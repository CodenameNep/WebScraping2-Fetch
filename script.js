function buscarPrecos() {
    let proxy = "https://corsproxy.io/?" + encodeURIComponent("https://store.steampowered.com/");
  
    fetch(proxy)
      .then(res => res.text())
      .then(html => {
        let parser = new DOMParser();
        let doc = parser.parseFromString(html, "text/html");
  
        let originais = doc.querySelectorAll(".discount_original_price");
        let finais = doc.querySelectorAll(".discount_final_price");
  

        let lista = document.getElementById("lista");
          lista = document.createElement("div");
          lista.id = "lista";
          document.body.appendChild(lista);
  
        originais.forEach((p, i) => {
          let precoOriginal = p.textContent.trim();
          let precoFinal = finais[i]?.textContent.trim()
  

          let div = document.createElement("div");
          div.className = "preco-item";
          div.innerHTML = `
            <div class="original">Preço sem desconto: ${precoOriginal}</div>
            <div class="final">Preço final: ${precoFinal}</div>
          `;
  
          lista.appendChild(div);
        });
      });
  }
  