
// =========== Loading Spinner Design ============
/*
<div class="flex items-center justify-center py-12">
    <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
</div>
*/

// =========== Empty State Design ============
/*
<div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
        <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
    </div>
    <p class="text-gray-500 text-lg">No recipes found</p>
    <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
</div>
*/


export default class Components {
  //     LoadingSpinne()
  //     {
  //         return `<div class="flex items-center justify-center py-12">
  //     <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
  // </div>`
  //     }
  //     EmptyState()
  //     {
  //         return `<div class="flex flex-col items-center justify-center py-12 text-center">
  //     <div class="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
  //         <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
  //     </div>
  //     <p class="text-gray-500 text-lg">No recipes found</p>
  //     <p class="text-gray-400 text-sm mt-2">Try searching for something else</p>
  // </div>`
  //     }
  displayAreas(areas) {
    const allButton = `
        <button id="all-cuisines-btn"  class="px-4 py-2 bg-emerald-600 text-white rounded-full font-medium text-sm whitespace-nowrap hover:bg-emerald-700 transition-all">
            All Cuisines
        </button>
    `
    return allButton + areas.map(area => `
            <button id="areas"
              class="px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"
            >
              ${area.name}
            </button>`).join('')
  }

  displayCategories(categories) {
    const categoryStyles = {
      'Beef': { icon: 'fa-drumstick-bite', color: 'from-red-500 to-red-600', bg: 'from-red-50 to-red-100' },
      'Chicken': { icon: 'fa-drumstick-bite', color: 'from-orange-400 to-orange-500', bg: 'from-orange-50 to-orange-100' },
      'Dessert': { icon: 'fa-ice-cream', color: 'from-blue-400 to-blue-500', bg: 'from-pink-50 to-pink-100' },
      'Lamb': { icon: 'fa-drumstick-bite', color: 'from-orange-500 to-red-500', bg: 'from-orange-50 to-red-50' },
      'Miscellaneous': { icon: 'fa-bowl-rice', color: 'from-blue-400 to-blue-500', bg: 'from-slate-50 to-slate-100' },
      'Pasta': { icon: 'fa-bowl-food', color: 'from-orange-500 to-orange-600', bg: 'from-orange-50 to-orange-100' },
      'Pork': { icon: 'fa-bacon', color: 'from-red-400 to-red-500', bg: 'from-red-50 to-red-100' },
      'Seafood': { icon: 'fa-fish', color: 'from-blue-400 to-blue-500', bg: 'from-blue-50 to-blue-100' },
      'Side': { icon: 'fa-plate-wheat', color: 'from-green-500 to-green-600', bg: 'from-emerald-50 to-emerald-100' },
      'Starter': { icon: 'fa-utensils', color: 'from-cyan-500 to-cyan-600', bg: 'from-cyan-50 to-cyan-100' },
      'Vegan': { icon: 'fa-seedling', color: 'from-green-500 to-green-600', bg: 'from-green-50 to-green-100' },
      'Vegetarian': { icon: 'fa-leaf', color: 'from-green-400 to-green-500', bg: 'from-green-50 to-green-100' },
      'Breakfast': { icon: 'fa-mug-hot', color: 'from-amber-400 to-amber-500', bg: 'from-amber-50 to-amber-100' },
      'Goat': { icon: 'fa-drumstick-bite', color: 'from-green-500 to-green-600', bg: 'from-lime-50 to-lime-100' },
    }
    return categories.map(categorie => {
      const style = categoryStyles[categorie.name] || { icon: 'fa-utensils', color: 'from-emerald-400 to-green-500', bg: 'from-emerald-50 to-teal-50' }

      return `<div
              class="category-card bg-gradient-to-br ${style.bg} rounded-xl p-3 border border-emerald-200 hover:border-emerald-400 hover:shadow-md cursor-pointer transition-all group"
              data-category="${categorie.name}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br ${style.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid ${style.icon}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${categorie.name}</h3>
                </div>
              </div>
            </div>`}).join('')
  }

  displayAllRecipe(allRecipes) {
    return allRecipes.map(allRecipe => `
                <div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${allRecipe.id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${allRecipe.thumbnail}"
                  alt="Teriyaki Chicken Casserole"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-gray-700"
                  >
                  <i class="fa-solid fa-tag text-emerald-600 mr-1"></i>
                    ${allRecipe.category}
                  </span>
                  <span
                    class="px-2 py-1 bg-white/90 text-xs font-semibold rounded-full text-gray-700"
                  >
                  <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${allRecipe.area}
                  </span>
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${allRecipe.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                ${allRecipe.instructions}

                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${allRecipe.category}

                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${allRecipe.area}
                  </span>
                </div>
              </div>
            </div>
    `
    ).join('')
  }

  displayDetails(Details) {
    return `
    <div class="max-w-7xl mx-auto">
      <button
        id="back-to-meals-btn"
        class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
      >
        <i class="fa-solid fa-arrow-left"></i>
        <span>Back to Recipes</span>
      </button>

      <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
        <div class="relative h-80 md:h-96">
          <img
            src="${Details.thumbnail}"
            alt="${Details.name}"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          <div class="absolute bottom-0 left-0 right-0 p-8">
            <div class="flex items-center gap-3 mb-3">
              <span class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full">${Details.category}</span>
              <span class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full">${Details.area}</span>
            </div>
            <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
              ${Details.name}
            </h1>
            <div class="flex items-center gap-6 text-white/90">
              <span class="flex items-center gap-2">
                <i class="fa-solid fa-clock"></i>
                <span>30 min</span>
              </span>
              <span class="flex items-center gap-2">
                <i class="fa-solid fa-utensils"></i>
                <span id="hero-servings">4 servings</span>
              </span>
              <span class="flex items-center gap-2">
                <i class="fa-solid fa-fire"></i>
                <span id="hero-calories">Calculating...</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-wrap gap-3 mb-8">
        <button
          id="log-meal-btn"
          class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
          data-meal-id="${Details.id}"
        >

        </button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div class="lg:col-span-2 space-y-8">
          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i class="fa-solid fa-list-check text-emerald-600"></i>
              Ingredients
              <span class="text-sm font-normal text-gray-500 ml-auto">9 items</span>
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${Details.ingredients.map(ing => `
                <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                  <input
                    type="checkbox"
                    class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
                  />
                  <span class="text-gray-700">
                    <span class="font-medium text-gray-900">${ing.measure}</span> ${ing.ingredient}
                  </span>
                </div>
              `).join('')}  
            </div>
          </div>

          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
              Instructions
            </h2>
            <div class="space-y-4">
              ${Details.instructions.map((step, i) => `
                <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
                  <div class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
                     ${i + 1}
                  </div>
                  <p class="text-gray-700 leading-relaxed pt-2">
                    ${step}
                  </p>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bg-white rounded-2xl shadow-lg p-6">
            <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i class="fa-solid fa-video text-red-500"></i>
              Video Tutorial
            </h2>
            <div class="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
              <iframe
                src="${Details.youtube.replace('watch?v=', 'embed/')}"
                class="absolute inset-0 w-full h-full"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen
              ></iframe>
            </div>
          </div>
        </div> 

        <div id="nutrition-column" class="lg:col-span-1"><div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
        <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <i class="fa-solid fa-chart-pie text-emerald-600"></i>
            Nutrition Facts
        </h2>
        <div class="text-center py-8">
        <div class="text-emerald-600 rounded-full p-2 text-3xl w-20 mx-auto"><i class="fa-solid fa-calculator"></i></div>
            <p class="text-gray-600 font-medium">Calculating Nutrition</p>
            <p class="text-gray-400 text-sm">Analyzing ingredients...</p>
            <i class="fa-solid fa-ellipsis text-emerald-600 text-3xl mb-3"></i>
        </div>
    </div> </div> `;
  }

  displayNutrition(nutrition) {
    return `
    <div class="space-y-6 sticky top-24">
      <div class="bg-white rounded-2xl shadow-lg p-6">
        <h2 class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <i class="fa-solid fa-chart-pie text-emerald-600"></i>
          Nutrition Facts
        </h2>
        <div id="nutrition-facts-container">
          <p class="text-sm text-gray-500 mb-4">Per serving</p>

          <div class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl">
            <p class="text-sm text-gray-600">Calories per serving</p>
            <p class="text-4xl font-bold text-emerald-600">${nutrition.data.perServing.calories}</p>
            <p class="text-xs text-gray-500 mt-1">Total: ${nutrition.data.totals.calories} cal</p>
          </div>

          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span class="text-gray-700">Protein</span>
              </div>
              <span class="font-bold text-gray-900">${nutrition.data.perServing.protein}g</span>
            </div>
            <div class="w-full bg-gray-100 rounded-full h-2">
              <div class="bg-emerald-500 h-2 rounded-full" style="width: 84%"></div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                <span class="text-gray-700">Carbs</span>
              </div>
              <span class="font-bold text-gray-900">${nutrition.data.perServing.carbs}g</span>
            </div>
            <div class="w-full bg-gray-100 rounded-full h-2">
              <div class="bg-blue-500 h-2 rounded-full" style="width: 17%"></div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                <span class="text-gray-700">Fat</span>
              </div>
              <span class="font-bold text-gray-900">${nutrition.data.perServing.fat}g</span>
            </div>
            <div class="w-full bg-gray-100 rounded-full h-2">
              <div class="bg-purple-500 h-2 rounded-full" style="width: 12%"></div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                <span class="text-gray-700">Fiber</span>
              </div>
              <span class="font-bold text-gray-900">${nutrition.data.perServing.fiber}g</span>
            </div>
            <div class="w-full bg-gray-100 rounded-full h-2">
              <div class="bg-orange-500 h-2 rounded-full" style="width: 14%"></div>
            </div>

            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                <span class="text-gray-700">Sugar</span>
              </div>
              <span class="font-bold text-gray-900">${nutrition.data.perServing.sugar}g</span>
            </div>
            <div class="w-full bg-gray-100 rounded-full h-2">
              <div class="bg-pink-500 h-2 rounded-full" style="width: 24%"></div>
            </div>
          </div>

          <div class="mt-6 pt-6 border-t border-gray-100">
            <h3 class="text-sm font-semibold text-gray-900 mb-3">
              Other
            </h3>
            <div class="flex gap-2 text-sm">
              <div class="flex justify-between gap-3">
                <span class="text-gray-600 text-sm">Cholesterol</span>
                <span class="font-medium">${nutrition.data.perServing.cholesterol}mg</span>
              </div>
              <div class="flex justify-between gap-2">
                <span class="text-gray-600 text-sm">Sodium</span>
                <span class="font-medium">${nutrition.data.perServing.sodium}mg</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  }

  displayLogModal(meal) {
    return `
    <div class="fixed test inset-0 bg-black/50 z-50 flex items-center justify-center">
        <div class="bg-white rounded-2xl p-6 w-96 shadow-xl">
            <div class="flex items-center gap-3 mb-4">
                <img src="${meal.thumbnail}" class="w-14 h-14 rounded-xl object-cover"/>
                <div>
                    <h3 class="font-bold text-gray-900">Log This Meal</h3>
                    <p class="text-sm text-gray-500">${meal.name}</p>
                </div>
            </div>
            
            <p class="text-sm font-semibold text-gray-700 mb-3">Number of Servings</p>
            <div class="flex items-center gap-4 mb-4">
                <button id="decrease-serving" class="w-8 h-8 rounded-md bg-gray-100 font-bold">−</button>
                <input type="number" value="1" min="0.5" max="10" step="0.5" id="serving-count" class="text-xl font-bold rounded-md w-12"></input>
                <button id="increase-serving" class="w-8 h-8 rounded-md bg-gray-100 font-bold">+</button>
            </div>
              <p class="text-sm text-gray-500 mb-3">Estimated nutrition per serving:</p>
            <div class="grid grid-cols-4 gap-2 mb-6">
                <div class="text-center">
                    <p class="text-lg font-bold text-blue-600">${meal.caloriesPerServing}</p>
                    <p class="text-xs text-gray-500">Calories</p>
                </div>
                <div class="text-center">
                    <p class="text-lg font-bold text-emerald-600">${meal.proteinPerServing}g</p>
                    <p class="text-xs text-gray-500">Protein</p>
                </div>
                <div class="text-center">
                    <p class="text-lg font-bold text-amber-600">${meal.carbsPerServing}g</p>
                    <p class="text-xs text-gray-500">Carbs</p>
                </div>
                <div class="text-center">
                    <p class="text-lg font-bold text-purple-600">${meal.fatPerServing}g</p>
                    <p class="text-xs text-gray-500">Fat</p>
                </div>
            </div>
            
            <div class="flex gap-3 mt-6">
                <button id="cancel-log" class="flex-1 py-2 border border-gray-300 rounded-xl font-medium">Cancel</button>
                <button id="confirm-log" class="flex-1 py-2 bg-blue-600 text-white rounded-xl font-semibold">Log Meal</button>
            </div>
        </div>
    </div>
    `
  }

  displayLoggedItems(meals) {
    return meals.map(meal => `
        <div class="flex items-center gap-4 p-4 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-200">
            <img src="${meal.thumbnail}" class="w-14 h-14 rounded-xl object-cover"/>
            <div class="flex-1">
                <h4 class="font-semibold text-gray-900">${meal.name}</h4>
                <p class="text-sm"><span class=" text-gray-500">${meal.servings} serving</span> <span class=" text-gray-700 p-1">•</span><span class="text-green-700">Recipe</span></p>
                <p class="text-xs text-gray-500">${meal.date}</p>
            </div>
            <div class="text-right flex gap-2">
            <div>
             <p class="font-bold text-green-700">${parseFloat(meal.calories).toFixed(1)}</p>
             <p class="text-xs text-gray-500">kcal</p></div>
            </div>
            <div class="text-xs  bg-blue-50 p-1"><p>${parseFloat(meal.protein).toFixed(1)}g P</p></div>
            <div class="text-xs  bg-orange-50 p-1"><p>${parseFloat(meal.carbs).toFixed(1)}g C</p></div>
            <div class="text-xs  bg-purple-50 p-1"><p>${parseFloat(meal.fat).toFixed(1)}g F</p></div>
            <button class="delete-meal-btn text-gray-400 hover:text-red-600" data-meal-id="${meal.id}">
                <i class="fa-solid fa-trash text-xs"></i>
            </button>
        </div>
    `).join('')
  }

  displayProduct(products) {
    return products.map(product => `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="7613034626844"
                data-name="${product.name}"
    data-brand="${product.brand}"
    data-image="${product.image}"
    data-calories="${product.nutrients.calories}"
    data-protein="${product.nutrients.protein}"
    data-carbs="${product.nutrients.carbs}"
    data-fat="${product.nutrients.fat}"
    data-sugar="${product.nutrients.sugar}"
    data-grade="${product.nutritionGrade}"
    data-nova="${product.novaGroup}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  <img
                    class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    src="${product.image}"
                    alt="${product.name}"
                    loading="lazy"
                  />

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    Nutri-Score A
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                    2
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                    ${product.brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                    ${product.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-weight-scale mr-1"></i>250g</span
                    >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${product.nutrients.calories.toFixed(1)} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${product.nutrients.protein.toFixed(1)}g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${product.nutrients.carbs.toFixed(1)}g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${product.nutrients.fat.toFixed(1)}g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${product.nutrients.sugar.toFixed(1)}g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`).join('')
  }

  displayProductModal(product) {
    return `
    <div class="fixed myEnd inset-0 bg-black/50 z-50 flex items-center justify-center">
        <div class="bg-white rounded-2xl p-6 w-[500px] shadow-xl">
            <div class="flex items-center gap-4 mb-6">
                <img src="${product.image}" class="w-20 h-20 object-contain rounded-xl bg-gray-100 p-2"/>
                <div>
                    <p class="text-sm text-gray-500">${product.brand}</p>
                    <h3 class="text-2xl font-bold text-gray-900">${product.name}</h3>
                </div>
                <button id="close-product-modal" class="ml-auto text-gray-400 hover:text-gray-600">
                    <i class="fa-solid fa-xmark text-xl"></i>
                </button>
            </div>

            <div class="flex gap-3 mb-6">
                <div class="flex items-center gap-2 bg-red-100 px-3 py-2 rounded-xl">
                    <span class="bg-red-500 text-white font-bold px-2 py-1 rounded text-sm">E</span>
                    <div>
                        <p class="text-xs font-bold">Nutri-Score</p>
                        <p class="text-xs text-gray-500">Bad</p>
                    </div>
                </div>
                <div class="flex items-center gap-2 bg-orange-100 px-3 py-2 rounded-xl">
                    <span class="bg-orange-500 text-white font-bold w-8 h-8 rounded-full flex items-center justify-center">4</span>
                    <div>
                        <p class="text-xs font-bold">NOVA</p>
                        <p class="text-xs text-gray-500">Ultra-processed</p>
                    </div>
                </div>
            </div>

            <div class="bg-gray-50 rounded-2xl p-4 mb-6">
                <h4 class="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                    Nutrition Facts <span class="text-sm font-normal text-gray-500">(per 100g)</span>
                </h4>
                <p class="text-5xl font-bold text-center text-gray-900 mb-1">${parseFloat(product.nutrients.calories).toFixed(0)}</p>
                <p class="text-center text-gray-500 text-sm mb-4">Calories</p>
                
                <div class="grid grid-cols-4 gap-3 text-center">
                    <div>
                        <div class="w-full bg-gray-200 rounded-full h-1 mb-2">
                            <div class="bg-emerald-500 h-1 rounded-full" style="width: 30%"></div>
                        </div>
                        <p class="font-bold text-emerald-600">${parseFloat(product.nutrients.protein).toFixed(1)}g</p>
                        <p class="text-xs text-gray-500">Protein</p>
                    </div>
                    <div>
                        <div class="w-full bg-gray-200 rounded-full h-1 mb-2">
                            <div class="bg-blue-500 h-1 rounded-full" style="width: 60%"></div>
                        </div>
                        <p class="font-bold text-blue-600">${parseFloat(product.nutrients.carbs).toFixed(1)}g</p>
                        <p class="text-xs text-gray-500">Carbs</p>
                    </div>
                    <div>
                        <div class="w-full bg-gray-200 rounded-full h-1 mb-2">
                            <div class="bg-purple-500 h-1 rounded-full" style="width: 50%"></div>
                        </div>
                        <p class="font-bold text-purple-600">${parseFloat(product.nutrients.fat).toFixed(1)}g</p>
                        <p class="text-xs text-gray-500">Fat</p>
                    </div>
                    <div>
                        <div class="w-full bg-gray-200 rounded-full h-1 mb-2">
                            <div class="bg-orange-500 h-1 rounded-full" style="width: 40%"></div>
                        </div>
                        <p class="font-bold text-orange-600">${parseFloat(product.nutrients.sugar).toFixed(1)}g</p>
                        <p class="text-xs text-gray-500">Sugar</p>
                    </div>
                </div>
            </div>

            <div class="flex gap-3">
                <button id="log-food-btn" class="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700">
                    <i class="fa-solid fa-plus mr-2"></i>Log This Food
                </button>
                <button id="close-product-modal-2" class="px-6 py-3 border border-gray-300 rounded-xl font-medium hover:bg-gray-50">
                    Close
                </button>
            </div>
        </div>
    </div>
    `
  }

  displaAllCategProduct(products) {
    return products.map(product =>
      `              <button
                class="product-category-btn px-4 py-2 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-medium whitespace-nowrap hover:bg-emerald-200 transition-all"
              >
                <i class="fa-solid fa-cookie mr-1.5"></i>${product.name}
              </button>`
    ).join('')
  }

  displayWeeklyOverview(meals) {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
    const today = new Date()

    let totalWeekCal = 0
    let totalWeekItems = 0
    let daysOnGoal = 0

    const daysHTML = days.map((day, i) => {
      const date = new Date(today)
      const startOfWeek = today.getDate() - today.getDay() - 6
      date.setDate(startOfWeek + i)
      const dateStr = date.toLocaleDateString()
      const isToday = date.toDateString() === today.toDateString()

      const dayMeals = meals.filter(m => m.date === dateStr)
      const totalCal = dayMeals.reduce((sum, m) => sum + (parseFloat(m.calories) || 0), 0)

      totalWeekCal += totalCal
      totalWeekItems += dayMeals.length
      if (totalCal >= 2000) daysOnGoal++

      return `
        <div class="flex flex-col items-center py-3 px-2 ${isToday ? 'bg-indigo-50' : ''}">
            <p class="text-xs font-medium text-indigo-400 mb-1">${day}</p>
            <p class="text-base font-bold text-gray-900 mb-3">${date.getDate()}</p>
            <p class="text-lg font-bold ${totalCal > 0 ? 'text-green-700' : 'text-gray-300'}">${totalCal}</p>
            <p class="text-xs ${totalCal > 0 ? 'text-green-700' : 'text-gray-300'}">kcal</p>
            ${dayMeals.length > 0 ? `<p class="text-xs text-gray-500 mt-1">${dayMeals.length} items</p>` : ''}
        </div>`
    }).join('')

    setTimeout(() => {
      const weeklyAvg = Math.round(totalWeekCal / 7)
      const cards = document.querySelectorAll('.quick-log-btn p.font-semibold')
      if (cards.length >= 3) {
        cards[0].textContent = `${weeklyAvg} kcal`
        cards[1].textContent = `${totalWeekItems} items`
        cards[2].textContent = `${daysOnGoal}/7`
      }
    }, 0)

    return `
    <div class="grid grid-cols-7 gap-8">
        ${daysHTML}
    </div>`
  }


}





