class PortfolioItem {
    #title;
    #category;
    #description;
    constructor(title, category, description) {
        if (!title.trim()) {
            throw new Error("Title cannot be empty.");
        }
        if (!["Experience", "Projects"].includes(category)) {
            throw new Error("Invalid category.");
        }
        this.#title = title;
        this.#category = category;
        this.#description = description;
    }
    get title() {
        return this.#title;
    }
    get category() {
        return this.#category;
    }
    get description() {
        return this.#description;
    }
    matches(keyword, category) {
        const text = (
            this.#title + " " + this.#description
        ).toLowerCase();
        return text.includes(keyword.trim().toLowerCase()) &&
            (category === "All" || this.#category === category);
    }
}
class PortfolioManager {
    #items = [];
    #keyword = "";
    #category = "All";
    add(title, category, description) {
        const item = new PortfolioItem(
            title, category, description
        );
        this.#items.push(item);
    }
    setFilter(keyword, category) {
        if (!["All", "Experience", "Projects"].includes(category)) {
            throw new Error("Invalid filter.");
        }
        this.#keyword = keyword;
        this.#category = category;
    }
    filter() {
        return this.#items.filter(item =>
            item.matches(this.#keyword, this.#category)
        );
    }
    reset() {
        this.#keyword = "";
        this.#category = "All";
    }
}
class PortfolioView {
    constructor(manager) {
        this.manager = manager;
        this.search = document.getElementById("search");
        this.category = document.getElementById("category");
        this.list = document.getElementById("item-list");
        this.count = document.getElementById("result-count");
        this.search.addEventListener("input", () => {
            this.update();
        });
        this.category.addEventListener("change", () => {
            this.update();
        });
        document.getElementById("reset")
            .addEventListener("click", () => {
                this.search.value = "";
                this.category.value = "All";
                this.manager.reset();
                this.render();
            });
        this.render();
    }
    update() {
        this.manager.setFilter(
            this.search.value,
            this.category.value
        );
        this.render();
    }
    render() {
        const items = this.manager.filter();
        this.list.replaceChildren();
        this.count.textContent = `${items.length} results`;
        if (items.length === 0) {
            this.list.textContent = "No matching results found.";
            return;
        }
        items.forEach(item => {
            const card = document.createElement("div");
            card.className = "item-card";
            const category = document.createElement("span");
            category.className = "item-category";
            category.textContent = item.category;
            const title = document.createElement("h3");
            title.textContent = item.title;
            const description = document.createElement("p");
            description.textContent = item.description;
            card.append(category, title, description);
            this.list.appendChild(card);
        });
    }
}
const manager = new PortfolioManager();
manager.add(
    "Science Teaching Assistant",
    "Experience",
    "Approximately 2 years. Worked as a teaching assistant for high school Physics and Integrated Science. This experience helped me develop communication, problem-solving, and organizational skills."
);
manager.add(
    "Team Game Development Project",
    "Projects",
    "Collaborated with team members to develop a soccer game as part of a university course during my first semester. Used GitHub to share code, manage changes, and collaborate throughout the project."
);
manager.add(
    "Personal Portfolio Website",
    "Projects",
    "Created a personal portfolio website using HTML and CSS, and published it through GitHub Pages."
);
const view = new PortfolioView(manager);
