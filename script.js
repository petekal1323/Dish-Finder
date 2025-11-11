const searchBtn = document.getElementById('search-btn');
const mealList = document.getElementById('meal');
const mealDetailsContent = document.querySelector('.meal-details-content');
const recipeCloseBtn = document.getElementById('recipe-close-btn');
const resultsTitle = document.querySelector('.meal-result .results-title');
const searchInput = document.getElementById('search-input');

// event listeners
searchBtn.addEventListener('click', getMealList);
mealList.addEventListener('click', getMealRecipe);
recipeCloseBtn.addEventListener('click', () => {
    mealDetailsContent.parentElement.classList.remove('showRecipe');
});

// let pressing Enter to search
searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        searchBtn.click();
    }
});

// get meal list that matches with the ingredients
function getMealList() {
    let searchInputTxt = document.getElementById('search-input').value.trim();

    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${searchInputTxt}`)
        .then(response => response.json())
        .then(data => {
            let html = "";
            if (data.meals) {
                data.meals.forEach(meal => {
                    html += `

                        <div class="meal-item" data-id="${meal.idMeal}">
                            <div class="meal-img">
                                <img src="${meal.strMealThumb}" alt="food" />
                            </div>
                            <div class="meal-name">
                                <h3>${meal.strMeal}</h3>
                                <a href="#" class="recipe-btn">Get Recipe</a>
                            </div>
                        </div>
                    `;
                });
                mealList.classList.remove('notFound');
            } else {
                html += `<p>Sorry, we didn't find a meal with your search</p>`;
                mealList.classList.add('notFound');
            }
            mealList.innerHTML = html;

            if (resultsTitle) {
                resultsTitle.style.display = 'block';
            }

            console.log(data);
        });

    console.log(searchInputTxt.length);
}


// get meal recipe
function getMealRecipe(e) {
    e.preventDefault();
    //console.log(e.target);

    if (e.target.classList.contains('recipe-btn')) {
        let mealItem = e.target.parentElement.parentElement;
        //console.log(mealItem);
        fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealItem.dataset.id}`)
            .then(response => response.json())
            // .then(data => console.log(data));
            .then(data => mealRecipeModal(data.meals));
    }
}

// create modal

function mealRecipeModal(meal) {
    console.log(meal);
    meal = meal[0];
    let html = `
        <h2 class="recipe-title">${meal.strMeal}</h2>
            <p class="recipe-category">${meal.strCategory}</p>
            <div class="recipe-instruct">
              <h3>Instructions:</h3>
              <p>${meal.strInstructions}</p>
            </div>
            <div class="recipe-meal-img">
              <img src="${meal.strMealThumb}" alt="food" />
            </div>
            <div class="recipe-link">
              <a href="${meal.strYoutube}" target="_blank">Watch Video</a>
            </div>
    `;
    mealDetailsContent.innerHTML = html;
    mealDetailsContent.parentElement.classList.add('showRecipe');
}
