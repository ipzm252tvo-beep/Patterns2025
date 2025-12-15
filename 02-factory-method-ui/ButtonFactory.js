import PrimaryButton from "./PrimaryButton.js";

export default class ButtonFactory {
    createButton(type) {
        switch (type) {
            case "primary": return new PrimaryButton();
            default: throw new Error("Unknown type");
        }
    }
}
