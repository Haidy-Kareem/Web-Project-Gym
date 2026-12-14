// classes.js - Classes page (Member 5). Data comes from GET /api/classes through api.js.
// The server does the filtering, and the filters are kept in the URL so a reload keeps them.
(function () {
    const byId = (id) => document.getElementById(id);
    const grid = byId("classes-grid");
    const count = byId("result-count");
    const level = byId("level-filter");
    const search = byId("class-search");
    const empty = byId("classes-empty");
    const loading = byId("classes-loading");
    const errorBox = byId("classes-error");
    const chips = document.querySelectorAll("[data-category]");

    let category = "all";
    let latest = 0; // ignores answers that arrive after a newer request
    let typing;

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, character => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            };

            return entities[character];
        });
    }

    // Fix image paths returned by the backend.
    function getImageUrl(imagePath) {
        const path = String(imagePath ?? "").trim();

        if (!path) {
            return "";
        }

        if (/^(https?:)?\/\//i.test(path) || path.startsWith("data:")) {
            return path;
        }

        // Remove the leading slash so the image loads
        // relative to the frontend folder.
        return path.replace(/^\/+/, "");
    }

    function createClassCard(classItem) {
        return `
            <article class="card class-card" data-class-card>
                <div class="card__media">
                    <img
                        src="${escapeHTML(getImageUrl(classItem.image))}"
                        alt="${escapeHTML(classItem.name)}"
                        loading="lazy"
                    >
                </div>

                <div class="card__body">
                    <div class="class-card__tags">
                        <span class="tag tag--muted">
                            ${escapeHTML(classItem.category)}
                        </span>

                        <span class="tag tag--level">
                            ${escapeHTML(classItem.level)}
                        </span>
                    </div>

                    <h3 class="card__title class-card__title">
                        ${escapeHTML(classItem.name)}
                    </h3>

                    <p class="card__meta">
                        Coach: ${escapeHTML(classItem.coach)}
                    </p>

                    <p class="card__meta">
                        ${escapeHTML(classItem.day)} ·
                        ${escapeHTML(classItem.startTime)}
                    </p>

                    <p class="card__meta">
                        ${escapeHTML(classItem.durationMinutes)} minutes
                    </p>

                    <p class="class-card__description">
                        ${escapeHTML(classItem.description)}
                    </p>

                    <div class="card__footer">
                        <span class="class-card__price">
                            ${escapeHTML(classItem.price)} EGP
                        </span>

                        <a
                            class="btn class-card__link"
                            href="class-details.html?id=${encodeURIComponent(classItem._id)}"
                        >
                            View class
                        </a>
                    </div>
                </div>
            </article>
        `;
    }

    function markChips() {
        chips.forEach((chip) => {
            const active = chip.dataset.category === category;
            chip.classList.toggle("is-active", active);
            chip.setAttribute("aria-pressed", String(active));
        });
    }

    async function load() {
        const params = new URLSearchParams();
        if (category !== "all") params.set("category", category);
        if (level.value !== "all") params.set("level", level.value);
        if (search.value.trim()) params.set("q", search.value.trim());

        const query = params.toString() ? "?" + params : "";
        history.replaceState(null, "", location.pathname + query);

        const mine = ++latest;
        loading.hidden = false;
        empty.hidden = errorBox.hidden = true;

        try {
            const classes = await getJSON("/classes" + query);
            if (mine !== latest) return;
            grid.innerHTML = classes.map(createClassCard).join("");
            count.textContent = classes.length;
            empty.hidden = classes.length !== 0;
        } catch (error) {
            if (mine !== latest) return;
            grid.innerHTML = "";
            count.textContent = 0;
            errorBox.textContent = error.message + " Refresh the page to try again.";
            errorBox.hidden = false;
        }
        loading.hidden = true;
    }

    function clear() {
        category = "all";
        level.value = "all";
        search.value = "";
        markChips();
        load();
    }

    chips.forEach((chip) => chip.addEventListener("click", () => {
        category = chip.dataset.category;
        markChips();
        load();
    }));
    level.addEventListener("change", load);
    search.addEventListener("input", () => {
        clearTimeout(typing);
        typing = setTimeout(load, 300); // wait until the visitor stops typing
    });
    byId("clear-filters").addEventListener("click", clear);
    byId("empty-clear-filters").addEventListener("click", clear);

    // restore the filters from the address bar
    const saved = new URLSearchParams(location.search);
    category = saved.get("category") || "all";
    level.value = saved.get("level") || "all";
    search.value = saved.get("q") || "";
    markChips();
    load();
})();
