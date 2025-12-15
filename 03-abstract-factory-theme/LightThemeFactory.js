export default class LightThemeFactory {
    createButton() {
        const b = document.createElement("button");
        b.textContent = "Light Button";
        b.style.background = "#eee";
        return b;
    }

    createInput() {
        const i = document.createElement("input");
        i.style.border = "1px solid #000";
        return i;
    }
}
