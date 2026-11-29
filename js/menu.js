// Esc sluit het submenu: de focus gaat weg van het element dat ze had
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.activeElement.blur();
    }
});
