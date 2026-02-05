// Recipe data - Foundation for all 4 parts
const recipes = [
    {
        id: 1,
        title: "Classic Spaghetti Carbonara",
        time: 25,
        difficulty: "easy",
        description: "A creamy Italian pasta dish made with eggs, cheese, pancetta, and black pepper.",
        category: "pasta",
    },
    {
        id: 2,
        title: "Chicken Tikka Masala",
        time: 45,
        difficulty: "medium",
        description: "Tender chicken pieces in a creamy, spiced tomato sauce.",
        category: "curry",
    },
    {
        id: 3,
        title: "Homemade Croissants",
        time: 180,
        difficulty: "hard",
        description: "Buttery, flaky French pastries that require patience but deliver amazing results.",
        category: "baking",
    },
    {
        id: 4,
        title: "Greek Salad",
        time: 15,
        difficulty: "easy",
        description: "Fresh vegetables, feta cheese, and olives tossed in olive oil and herbs.",
        category: "salad",
    },
    {
        id: 5,
        title: "Beef Wellington",
        time: 120,
        difficulty: "hard",
        description: "Tender beef fillet coated with mushroom duxelles and wrapped in puff pastry.",
        category: "meat",
    },
    {
        id: 6,
        title: "Vegetable Stir Fry",
        time: 20,
        difficulty: "easy",
        description: "Colorful mixed vegetables cooked quickly in a savory sauce.",
        category: "vegetarian",
    },
    {
        id: 7,
        title: "Pad Thai",
        time: 30,
        difficulty: "medium",
        description: "Thai stir-fried rice noodles with shrimp, peanuts, and tangy tamarind sauce.",
        category: "noodles",
    },
    {
        id: 8,
        title: "Margherita Pizza",
        time: 60,
        difficulty: "medium",
        description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil.",
        category: "pizza",
    },
];

// State
let currentFilter = 'all';
let currentSort = 'none';

// DOM Selection
const recipeContainer = document.querySelector('#recipe-container');
console.log(recipeContainer);

const filterButtons = document.querySelectorAll('[data-filter]');
const sortButtons = document.querySelectorAll('[data-sort]');


// Create recipe card HTML
const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card" data-id="${recipe.id}">
            <h3>${recipe.title}</h3>
            <div class="recipe-meta">
                <span>⏱️ ${recipe.time} min</span>
                <span class="difficulty ${recipe.difficulty}">
                    ${recipe.difficulty}
                </span>
            </div>
            <p>${recipe.description}</p>
        </div>
    `;
};

// Render recipes
const renderRecipes = (recipesToRender) => {
    const recipeCardsHTML = recipesToRender
        .map(createRecipeCard)
        .join('');

    recipeContainer.innerHTML = recipeCardsHTML;
};


// Initialize app
console.log('Total recipes:', recipes.length);
console.log('First recipe:', recipes[0]);

renderRecipes(recipes);

console.log('Rendering complete!');

const filterByDifficulty = (recipes, difficulty) =>
    recipes.filter(recipe => recipe.difficulty === difficulty);

const filterByTime = (recipes, maxTime) =>
    recipes.filter(recipe => recipe.time < maxTime);

const applyFilter = (recipes, filterType) => {
    switch (filterType) {
        case 'easy':
        case 'medium':
        case 'hard':
            return filterByDifficulty(recipes, filterType);
        case 'quick':
            return filterByTime(recipes, 30);
        default:
            return recipes;
    }
};

const sortByName = (recipes) =>
    [...recipes].sort((a, b) => a.title.localeCompare(b.title));

const sortByTime = (recipes) =>
    [...recipes].sort((a, b) => a.time - b.time);

const applySort = (recipes, sortType) => {
    switch (sortType) {
        case 'name':
            return sortByName(recipes);
        case 'time':
            return sortByTime(recipes);
        default:
            return recipes;
    }
};
const updateDisplay = () => {
    let result = recipes;

    result = applyFilter(result, currentFilter);
    result = applySort(result, currentSort);

    console.log(
        `Displaying ${result.length} recipes (Filter: ${currentFilter}, Sort: ${currentSort})`
    );

    renderRecipes(result);
};

const updateActiveButtons = () => {
    filterButtons.forEach(btn => {
        btn.classList.toggle(
            'active',
            btn.dataset.filter === currentFilter
        );
    });

    sortButtons.forEach(btn => {
        btn.classList.toggle(
            'active',
            btn.dataset.sort === currentSort
        );
    });
};

const handleFilterClick = (event) => {
    currentFilter = event.target.dataset.filter;
    updateActiveButtons();
    updateDisplay();
};

const handleSortClick = (event) => {
    currentSort = event.target.dataset.sort;
    updateActiveButtons();
    updateDisplay();
};

const setupEventListeners = () => {
    filterButtons.forEach(button =>
        button.addEventListener('click', handleFilterClick)
    );

    sortButtons.forEach(button =>
        button.addEventListener('click', handleSortClick)
    );
};

setupEventListeners();
updateDisplay();

const RecipeApp = (function () {
    console.log("RecipeApp initializing...");


const recipes = [
    {
        id: 1,
        title: "Pasta",
        difficulty: "Easy",
        ingredients: [
            "Pasta",
            "Salt",
            "Olive oil",
            "Garlic",
            "Tomato sauce"
        ],
        steps: [
            "Boil water",
            {
                text: "Prepare sauce",
                substeps: [
                    "Heat oil",
                    "Add garlic",
                    {
                        text: "Spice mix",
                        substeps: ["Add chili", "Add oregano"]
                    }
                ]
            },
            "Mix pasta and sauce",
            "Serve hot"
        ]
    }
];

const renderSteps = (steps, level = 0) => {
    let html = "<ul>";

    steps.forEach(step => {
        if (typeof step === "string") {
            html += `<li class="step level-${level}">➡ ${step}</li>`;
        } else {
            html += `<li class="step level-${level}">
                        ➡ ${step.text}
                        ${renderSteps(step.substeps, level + 1)}
                     </li>`;
        }
    });

    html += "</ul>";
    return html;
};

const createStepsHTML = (recipe) => {
    return `
        <div class="steps-container" data-recipe-id="${recipe.id}">
            ${renderSteps(recipe.steps)}
        </div>
    `;
};

const createRecipeCard = (recipe) => {
    return `
        <div class="recipe-card">
            <h3>${recipe.title}</h3>

            <button class="toggle-btn"
                    data-toggle="steps"
                    data-recipe-id="${recipe.id}">
                Show Steps
            </button>

            <button class="toggle-btn"
                    data-toggle="ingredients"
                    data-recipe-id="${recipe.id}">
                Show Ingredients
            </button>

            ${createStepsHTML(recipe)}

            <div class="ingredients-container"
                 data-recipe-id="${recipe.id}">
                <ul>
                    ${recipe.ingredients.map(i => `<li>${i}</li>`).join("")}
                </ul>
            </div>
        </div>
    `;
};

const handleToggleClick = (e) => {
    if (!e.target.classList.contains("toggle-btn")) return;

    const button = e.target;
    const recipeId = button.dataset.recipeId;
    const type = button.dataset.toggle;

    const container = document.querySelector(
        `.${type}-container[data-recipe-id="${recipeId}"]`
    );

    container.classList.toggle("visible");

    button.textContent =
        container.classList.contains("visible")
            ? `Hide ${type.charAt(0).toUpperCase() + type.slice(1)}`
            : `Show ${type.charAt(0).toUpperCase() + type.slice(1)}`;
};

const setupEventListeners = () => {
    document
        .querySelector("#recipe-container")
        .addEventListener("click", handleToggleClick);

    console.log("Event listeners attached!");
};

const init = () => {
    setupEventListeners();
    updateDisplay();
    console.log("RecipeApp ready!");
};

return {
    init,
    updateDisplay
};
})();

RecipeApp.init();

(() => {

    /* ================= STATE ================= */

    const recipes = [
        {
            id: 1,
            title: "Pasta",
            description: "Italian pasta recipe",
            ingredients: ["pasta", "salt", "cheese"]
        },
        {
            id: 2,
            title: "Fried Rice",
            description: "Chinese rice recipe",
            ingredients: ["rice", "oil", "vegetables"]
        },
        {
            id: 3,
            title: "Sandwich",
            description: "Simple sandwich",
            ingredients: ["bread", "butter", "vegetables"]
        }
    ];

    let activeFilter = "all";
    let activeSort = "none";
    let searchQuery = "";

    let favorites = JSON.parse(localStorage.getItem("recipeFavorites")) || [];

    let debounceTimer = null;

    /* ================= DOM REFERENCES ================= */

    const recipeContainer = document.querySelector("#recipe-container");
    const searchInput = document.querySelector("#search-input");
    const clearSearchBtn = document.querySelector("#clear-search");
    const recipeCounter = document.querySelector("#recipe-counter");

    /* ================= CREATE CARD ================= */

    const createRecipeCard = (recipe) => {

        const isFavorite = favorites.includes(recipe.id);

        return `
        <div class="recipe-card">
            <h3>${recipe.title}</h3>
            <p>${recipe.description}</p>

            <button 
                class="favorite-btn"
                data-recipe-id="${recipe.id}">
                ${isFavorite ? "❤️" : "🤍"}
            </button>
        </div>
        `;
    };

    /* ================= RENDER ================= */

    const renderRecipes = (recipesList) => {
        recipeContainer.innerHTML = recipesList
            .map(createRecipeCard)
            .join("");
    };

    /* ================= SEARCH ================= */

    const applySearch = (recipesList, query) => {

        if (!query) return recipesList;

        const lowerQuery = query.toLowerCase();

        return recipesList.filter(recipe => {

            const titleMatch =
                recipe.title.toLowerCase().includes(lowerQuery);

            const ingredientMatch =
                recipe.ingredients.some(ingredient =>
                    ingredient.toLowerCase().includes(lowerQuery)
                );

            const descriptionMatch =
                recipe.description.toLowerCase().includes(lowerQuery);

            return titleMatch || ingredientMatch || descriptionMatch;
        });
    };

    /* ================= FILTER ================= */

    const filterFavorites = (recipesList) => {
        return recipesList.filter(recipe =>
            favorites.includes(recipe.id)
        );
    };

    const applyFilter = (recipesList, filterType) => {

        switch (filterType) {

            case "favorites":
                return filterFavorites(recipesList);

            default:
                return recipesList;
        }
    };

    /* ================= SORT ================= */

    const applySort = (recipesList, sortType) => {

        if (sortType === "title") {
            return [...recipesList].sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        return recipesList;
    };

    /* ================= COUNTER ================= */

    const updateCounter = (visible, total) => {
        recipeCounter.textContent =
            `Showing ${visible} of ${total} recipes`;
    };

    /* ================= FAVORITES ================= */

    const toggleFavorite = (id) => {

        if (favorites.includes(id)) {
            favorites = favorites.filter(f => f !== id);
        } else {
            favorites.push(id);
        }

        localStorage.setItem(
            "recipeFavorites",
            JSON.stringify(favorites)
        );

        updateDisplay();
    };

    /* ================= UPDATE DISPLAY ================= */

    const updateDisplay = () => {

        let result = [...recipes];

        // Search
        result = applySearch(result, searchQuery);

        // Filter
        result = applyFilter(result, activeFilter);

        // Sort
        result = applySort(result, activeSort);

        // Counter
        updateCounter(result.length, recipes.length);

        // Render
        renderRecipes(result);
    };

    /* ================= EVENT LISTENERS ================= */

    // Search with debounce
    searchInput.addEventListener("input", (e) => {

        clearTimeout(debounceTimer);

        debounceTimer = setTimeout(() => {
            searchQuery = e.target.value.trim();
            updateDisplay();
        }, 300);
    });

    // Clear search
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        searchQuery = "";
        updateDisplay();
    });

    // Favorite click using delegation
    document.addEventListener("click", (e) => {

        if (e.target.matches(".favorite-btn")) {
            const id = Number(e.target.dataset.recipeId);
            toggleFavorite(id);
        }
    });

    /* ================= INIT ================= */

    const init = () => {
        updateDisplay();
        console.log("Recipe App Loaded");
    };

    init();

})();
