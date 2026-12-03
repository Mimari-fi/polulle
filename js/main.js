// ===== Polulle – omat skriptit =====

// Mobiilissa hampurilaisvalikko jäisi auki, kun linkkiä painetaan,
// koska sivu ei vaihdu (linkit vievät saman sivun osioihin).
// Suljetaan valikko aina, kun jotain valikon linkkiä painetaan.

const menu = document.getElementById("mainNav");
const menuLinks = menu.querySelectorAll(".nav-link");

menuLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    // Suljetaan vain, jos valikko on auki (työpöydällä se ei koskaan ole "auki")
    if (menu.classList.contains("show")) {
      bootstrap.Collapse.getOrCreateInstance(menu).hide();
    }
  });
});
