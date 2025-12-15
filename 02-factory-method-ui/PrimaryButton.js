import Button from "./Button.js";

export default class PrimaryButton extends Button {
    render() {
        const btn = document.createElement("button");
        btn.textContent = "Primary";
        btn.style.background = "blue";
        btn.style.color = "white";
        return btn;
    }
}
