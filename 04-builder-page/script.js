import PageBuilder from "./PageBuilder.js";

const page = new PageBuilder()
    .addHeader("Builder Pattern")
    .addParagraph("Page created step by step")
    .addFooter("Footer")
    .build();

document.body.append(page);
