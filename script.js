function toggleMenu() {

    const menu = document.querySelector(".nav-links");

    if (menu.style.display === "flex") {
        menu.style.display = "none";
    } else {
        menu.style.display = "flex";
        menu.style.flexDirection = "column";
        menu.style.position = "absolute";
        menu.style.top = "80px";
        menu.style.right = "7%";
        menu.style.background = "white";
        menu.style.padding = "25px";
        menu.style.borderRadius = "15px";
        menu.style.boxShadow = "0 10px 30px rgba(0,0,0,0.1)";
    }

}


function sendMessage(event) {

    event.preventDefault();

    alert(
        "Obrigadu! Ita nia mensajen simu ona. 💚"
    );

}