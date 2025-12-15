export default class PageBuilder {
    constructor() {
        this.page = document.createElement("div");
    }

    addHeader(text) {
        const h = document.createElement("h1");
        h.textContent = text;
        this.page.append(h);
        return this;
    }

    addParagraph(text) {
        const p = document.createElement("p");
        p.textContent = text;
        this.page.append(p);
        return this;
    }

    addFooter(text) {
        const f = document.createElement("footer");
        f.textContent = text;
        this.page.append(f);
        return this;
    }

    build() {
        return this.page;
    }
}
