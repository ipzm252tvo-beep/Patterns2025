export default class Document {
    constructor(title, text) {
        this.title = title;
        this.text = text;
    }

    clone() {
        return new Document(this.title, this.text);
    }
}
