const API_URL = "http://localhost:3000/api/classes";

function initializeClassesPage() {
    const classesGrid = document.getElementById("classes-grid");
    const resultCount = document.getElementById("result-count");

    const levelFilter = document.getElementById("level-filter");
    const searchInput = document.getElementById("class-search");

    const clearButton = document.getElementById("clear-filters");
    const emptyClearButton = document.getElementById("empty-clear-filters");

    const emptyState = document.getElementById("classes-empty");
    const loadingState = document.getElementById("classes-loading");
    const errorState = document.getElementById("classes-error");

    const categoryButtons = document.querySelectorAll("[data-category]");

    let allClasses = [];
    let selectedCategory = "all";

    if (!classesGrid) {
        console.error("Error: classes-grid element was not found.");
        return;
    }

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

    function renderClasses(classes) {
        classesGrid.innerHTML = classes.map(createClassCard).join("");

        if (resultCount) {
            resultCount.textContent = classes.length;
        }

        if (emptyState) {
            emptyState.hidden = classes.length !== 0;
        }

        classesGrid.hidden = classes.length === 0;
    }

    function filterClasses() {
        const searchValue = searchInput
            ? searchInput.value.trim().toLowerCase()
            : "";

        const selectedLevel = levelFilter
            ? levelFilter.value
            : "all";

        const filteredClasses = allClasses.filter(classItem => {
            const category = String(classItem.category ?? "").toLowerCase();
            const level = String(classItem.level ?? "").toLowerCase();
            const name = String(classItem.name ?? "").toLowerCase();
            const coach = String(classItem.coach ?? "").toLowerCase();

            const matchesCategory =
                selectedCategory === "all" ||
                category === selectedCategory.toLowerCase();

            const matchesLevel =
                selectedLevel === "all" ||
                level === selectedLevel.toLowerCase();

            const matchesSearch =
                name.includes(searchValue) ||
                coach.includes(searchValue) ||
                category.includes(searchValue);

            return matchesCategory && matchesLevel && matchesSearch;
        });

        renderClasses(filteredClasses);
    }

    function clearFilters() {
        selectedCategory = "all";

        if (levelFilter) {
            levelFilter.value = "all";
        }

        if (searchInput) {
            searchInput.value = "";
        }

        categoryButtons.forEach(button => {
            const isAll = button.dataset.category === "all";

            button.classList.toggle("is-active", isAll);
            button.setAttribute("aria-pressed", String(isAll));
        });

        filterClasses();
    }

    async function loadClasses() {
        try {
            if (loadingState) {
                loadingState.hidden = false;
            }

            if (errorState) {
                errorState.hidden = true;
            }

            if (emptyState) {
                emptyState.hidden = true;
            }

            classesGrid.hidden = true;

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();

            if (Array.isArray(data)) {
                allClasses = data;
            } else if (Array.isArray(data.classes)) {
                allClasses = data.classes;
            } else if (Array.isArray(data.data)) {
                allClasses = data.data;
            } else {
                throw new Error("Invalid classes response");
            }

            allClasses = allClasses.filter(
                classItem => classItem && classItem.isActive !== false
            );

            if (loadingState) {
                loadingState.hidden = true;
            }

            filterClasses();

            console.log("Classes loaded successfully:", allClasses.length);

        } catch (error) {
            console.error("Error loading classes:", error);

            if (loadingState) {
                loadingState.hidden = true;
            }

            classesGrid.hidden = true;

            if (errorState) {
                errorState.hidden = false;
            }
        }
    }

    categoryButtons.forEach(button => {
        button.addEventListener("click", () => {
            selectedCategory = button.dataset.category || "all";

            categoryButtons.forEach(item => {
                const isActive = item === button;

                item.classList.toggle("is-active", isActive);
                item.setAttribute("aria-pressed", String(isActive));
            });

            filterClasses();
        });
    });

    if (levelFilter) {
        levelFilter.addEventListener("change", filterClasses);
    }

    if (searchInput) {
        searchInput.addEventListener("input", filterClasses);
    }

    if (clearButton) {
        clearButton.addEventListener("click", clearFilters);
    }

    if (emptyClearButton) {
        emptyClearButton.addEventListener("click", clearFilters);
    }

    window.loadClasses = loadClasses;

    loadClasses();
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeClassesPage);
} else {
    initializeClassesPage();
}
