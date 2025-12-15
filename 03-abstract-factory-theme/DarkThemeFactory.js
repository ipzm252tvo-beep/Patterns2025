export default class DarkThemeFactory {
    createButton() {
        const b = document.createElement("button");
        b.textContent = "Dark Button";
        b.style.background = "#333";
        b.style.color = "#fff";
        return b;
    }

    createInput() {
        const i = document.createElement("input");
        i.style.background = "#000";
        i.style.color = "#fff";
        return i;
    }
}
