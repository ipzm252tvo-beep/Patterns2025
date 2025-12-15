import ButtonFactory from "./ButtonFactory.js";

const factory = new ButtonFactory();
document.body.append(factory.createButton("primary").render());
