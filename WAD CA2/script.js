var XML_URL = "food.xml";

document.addEventListener("DOMContentLoaded", () => {
  loadContent();
});

async function loadContent() {
  var status = document.getElementById("status");
  var grid = document.getElementById("product-grid");

  fetch(XML_URL)
    .then((response) => response.text())
    .then((xmlText) => {
      var parser = new DOMParser();
      var xmlDOC = parser.parseFromString(xmlText, "application/xml");

      var products = xmlDOC.getElementsByTagName("product");

      status.textContent = "";
      grid.innerHTML = "";

      for (let i = 0; i < products.length; i++) {
        var product = products[i];
        var name = product.getElementsByTagName("name")[0].textContent;
        var description =
          product.getElementsByTagName("description")[0].textContent;
        var price = product.getElementsByTagName("price")[0].textContent;
        var image = product.getElementsByTagName("image")[0].textContent;
        var category = product.getElementsByTagName("category")[0].textContent;

        var card = document.createElement("div");
        card.className = "product-card";
        card.innerHTML = `
            <img src="${image}" alt="${name}" class="product-image">
            <h3>${name}</h3>
            <p>${description}</p>
            <p><strong>${price}</strong></p>
            `;
        grid.appendChild(card);
      }
    })
    .catch((error) => {
      status.textContent = "Error loading XML products.";
      console.error(error);
    });
}
