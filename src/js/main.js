/**
 * NutriPlan - Main Entry Point
 * 
 * This is the main entry point for the application.
 * Import your modules and initialize the app here.
 */

import Api from "./api.js";
import Components from "./ui/components.js";

const elements = {
    areas: document.getElementById('areas'),
    categoriesGrid: document.getElementById('categories-grid'),
    allRecipes: document.getElementById('recipes-grid'),
    mealDetails: document.getElementById('meal-details'),
}

const meal = new Api()
const recipe = new Components()

// x.LoadingSpinne()
// x.EmptyState()
let currentMeal = null
let logList = []
if (localStorage.getItem('foodLog') !== null) {
    logList = JSON.parse(localStorage.getItem('foodLog'))
}
class FoodLog {
    addMeal(mealData) {
        const log = {
            id: mealData.id,
            name: mealData.name,
            thumbnail: mealData.thumbnail,
            category: mealData.category,
            calories: mealData.calories,
            protein: mealData.protein,
            carbs: mealData.carbs,
            fat: mealData.fat,
            servings: mealData.servings,
            date: new Date().toLocaleDateString(),
        }

        logList.push(log)

        localStorage.setItem('foodLog', JSON.stringify(logList))
    }
    getMeals() {
        return JSON.parse(localStorage.getItem('foodLog')) || []
    }
    deletMeal(index) {
        logList.splice(index, 1)
        localStorage.setItem('foodLog', JSON.stringify(logList))
    }
    clearAll() {
        logList = []
        localStorage.removeItem('foodLog')
        document.querySelector('.countt').innerHTML = `Logged Items (0)`
    }
}
const foodLog = new FoodLog()

async function init() {

    const searchRecipInput = document.getElementById('search-input')
    searchRecipInput.addEventListener('input', async (e) => {
        const trem = e.target.value.trim()
        if (!trem) return
        const data = await meal.getSearchMeal(trem)
        elements.allRecipes.innerHTML = recipe.displayAllRecipe(data)
        document.getElementById('recipes-count').innerHTML = `Showing ${data.length} recipes`
    })

    document.getElementById('MealsRecipes').addEventListener('click', () => {
        window.location.hash = 'home'
        document.getElementById('foodlog-section').classList.add('hidden')
        document.getElementById('meal-categories-section').classList.remove('hidden')
        document.getElementById('search-filters-section').classList.remove('hidden')
        document.getElementById('all-recipes-section').classList.remove('hidden')
        document.getElementById('meal-details').classList.add('hidden')
        document.getElementById('products-section').classList.add('hidden')
        document.getElementById('MealsRecipes').classList.add('bg-emerald-50', 'text-emerald-700')
        document.getElementById('MealsRecipes').classList.remove('text-gray-600', 'hover:bg-gray-50')
        document.getElementById('foodLog').classList.remove('bg-emerald-50', 'text-emerald-700')
        document.getElementById('foodLog').classList.add('text-gray-600', 'hover:bg-gray-50')
        document.getElementById('ProductScanner').classList.remove('bg-emerald-50', 'text-emerald-700')
        document.getElementById('ProductScanner').classList.add('hover:bg-gray-50')
    })

    document.getElementById('ProductScanner').addEventListener('click', () => {
    window.location.hash = 'products'
        document.getElementById('foodlog-section').classList.add('hidden')
        document.getElementById('meal-categories-section').classList.add('hidden')
        document.getElementById('search-filters-section').classList.add('hidden')
        document.getElementById('all-recipes-section').classList.add('hidden')
        document.getElementById('meal-details').classList.add('hidden')
        document.getElementById('products-section').classList.remove('hidden')
        document.getElementById('MealsRecipes').classList.remove('bg-emerald-50', 'text-emerald-700')
        document.getElementById('MealsRecipes').classList.add('text-gray-600', 'hover:bg-gray-50')
        document.getElementById('foodLog').classList.remove('bg-emerald-50', 'text-emerald-700')
        document.getElementById('foodLog').classList.add('text-gray-600', 'hover:bg-gray-50')
        document.getElementById('ProductScanner').classList.add('bg-emerald-50', 'text-emerald-700')
        document.getElementById('ProductScanner').classList.remove('hover:bg-gray-50')
    })

    const allData = await meal.getRecipes()
    elements.areas.innerHTML = recipe.displayAreas(allData)

    const categorieData = await meal.getRecipesCate()
    elements.categoriesGrid.innerHTML = recipe.displayCategories(categorieData)

    document.getElementById('categories-grid').addEventListener('click', async (e) => {
        const card = e.target.closest('.category-card')
        if (!card) return
        const categoryName = card.dataset.category
        const data = await meal.getRecipesByCategory(categoryName)
        elements.allRecipes.innerHTML = recipe.displayAllRecipe(data)
        document.getElementById('recipes-count').innerHTML = `Showing ${data.length} recipes`
    })

    document.getElementById('recipes-grid').addEventListener('click', async (e) => {
        const myDeitail = e.target.closest('.recipe-card')
        if (!myDeitail) return
        const mealId = myDeitail.dataset.mealId
        document.getElementById('all-recipes-section').classList.add('hidden')
        document.getElementById('meal-categories-section').classList.add('hidden')
        document.getElementById('search-filters-section').classList.add('hidden')
        document.getElementById('meal-details').classList.remove('hidden')
        const getData = await meal.getDetails(mealId)
        currentMeal = getData
        elements.mealDetails.innerHTML = recipe.displayDetails(getData)
        const logBtn = document.getElementById('log-meal-btn')
        if (logBtn) {
            logBtn.innerHTML = `<i class="fa-solid fa-spinner animate-spin mr-2"></i> Calculating...`
            logBtn.disabled = true
        }
        document.getElementById('back-to-meals-btn').addEventListener('click', () => {
            document.getElementById('meal-details').classList.add('hidden')
            document.getElementById('all-recipes-section').classList.remove('hidden')
            document.getElementById('meal-categories-section').classList.remove('hidden')
            document.getElementById('search-filters-section').classList.remove('hidden')
        })

        const nutrition = await meal.getNutrition(
            currentMeal.name,
            currentMeal.ingredients.map(ing => `${ing.measure} ${ing.ingredient}`))
        document.getElementById('nutrition-column').innerHTML = recipe.displayNutrition(nutrition)
        currentMeal.caloriesPerServing = nutrition.data.perServing.calories
        currentMeal.proteinPerServing = nutrition.data.perServing.protein
        currentMeal.carbsPerServing = nutrition.data.perServing.carbs
        currentMeal.fatPerServing = nutrition.data.perServing.fat
        if (logBtn) {
            logBtn.innerHTML = `<i class="fa-solid fa-clipboard-list mr-2"></i> Log This Meal`
            logBtn.disabled = false
        }
        document.getElementById('hero-calories').textContent = `${currentMeal.caloriesPerServing} cal/serving`
    })

    document.getElementById('meal-details').addEventListener('click', (e) => {
        const logBtn = e.target.closest('#log-meal-btn')
        if (!logBtn) return
        const mealId = logBtn.dataset.mealId
        document.body.insertAdjacentHTML('beforeend', recipe.displayLogModal(currentMeal))
        let servings = 1
        document.getElementById('decrease-serving').addEventListener('click', () => {
            if (servings <= 0.5) return
            servings -= 0.5
            document.getElementById('serving-count').value = servings
        })
        document.getElementById('increase-serving').addEventListener('click', () => {
            if (servings >= 10) return
            servings += 0.5
            document.getElementById('serving-count').value = servings
        })
        document.getElementById('serving-count').addEventListener('input', () => {
            servings = parseFloat(document.getElementById('serving-count').value)
        })

        document.getElementById('confirm-log').addEventListener('click', () => {
            currentMeal.servings = servings
            currentMeal.calories = Math.round(currentMeal.caloriesPerServing * servings)
            currentMeal.protein = Math.round(currentMeal.proteinPerServing * servings)
            currentMeal.carbs = Math.round(currentMeal.carbsPerServing * servings)
            currentMeal.fat = Math.round(currentMeal.fatPerServing * servings)
            Swal.fire({
                title: "Meal Logged!",
                text: `${currentMeal.name} (${servings}serving) has been added to your daily log.`,
                footer: `<div class="text-green-600 text-lg  font-bold">+${currentMeal.calories}calories</div>`,
                icon: "success",
                draggable: true,
                showConfirmButton: false,
                timer: 2000
            });
            document.getElementById('logged-items-list').innerHTML = recipe.displayLoggedItems(foodLog.getMeals())
            foodLog.addMeal(currentMeal)
            updateTodayNutrition()
            document.querySelector('.test').remove()
        })
        document.getElementById('cancel-log').addEventListener('click', (e) => {
            document.querySelector('.test').remove()
        })
        document.querySelector('.test').addEventListener('click', (e) => {
            if (e.target === document.querySelector('.test')) {
                document.querySelector('.test').remove()
            }
        })
    })

    document.getElementById('foodLog').addEventListener('click', () => {
    window.location.hash = 'foodlog'

        document.getElementById('foodlog-section').classList.remove('hidden')
        document.getElementById('meal-categories-section').classList.add('hidden')
        document.getElementById('search-filters-section').classList.add('hidden')
        document.getElementById('all-recipes-section').classList.add('hidden')
        document.getElementById('meal-details').classList.add('hidden')
        document.getElementById('products-section').classList.add('hidden')
        document.getElementById('MealsRecipes').classList.remove('bg-emerald-50', 'text-emerald-700')
        document.getElementById('MealsRecipes').classList.add('text-gray-600', 'hover:bg-gray-50')
        document.getElementById('foodLog').classList.add('bg-emerald-50', 'text-emerald-700')
        document.getElementById('foodLog').classList.remove('text-gray-600', 'hover:bg-gray-50')
        document.getElementById('ProductScanner').classList.remove('bg-emerald-50', 'text-emerald-700')
        document.getElementById('ProductScanner').classList.add('hover:bg-gray-50')
        const meals = foodLog.getMeals()
        if (meals.length > 0) {
            document.getElementById('clear-foodlog').classList.remove('hidden')
            document.querySelector('.countt').innerHTML = `Logged Items (${meals.length})`
        }
        else {
            document.getElementById('clear-foodlog').classList.add('hidden')
            document.querySelector('.countt').innerHTML = `Logged Items (${meals.length})`
        }
        document.getElementById('logged-items-list').innerHTML =
            meals.length > 0 ? recipe.displayLoggedItems(meals) : '<p class="text-gray-500 text-center py-8">No meals logged today</p>'
        document.getElementById('weekly-chart').innerHTML = recipe.displayWeeklyOverview(meals)
        document.getElementById('foodlog-date').textContent = new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            month: 'long',
            day: 'numeric'
        })
    })

    document.getElementById('logged-items-list').addEventListener('click', (e) => {
        const deleteBtn = e.target.closest('.delete-meal-btn')
        if (!deleteBtn) return
        const mealId = deleteBtn.dataset.mealId
        const index = logList.findIndex(meal => meal.id === mealId)
        foodLog.deletMeal(index)
        updateTodayNutrition()
        const meals = foodLog.getMeals()
        document.getElementById('weekly-chart').innerHTML = recipe.displayWeeklyOverview(foodLog.getMeals())

        if (meals.length > 0) {
            document.getElementById('clear-foodlog').classList.remove('hidden')
            document.querySelector('.countt').innerHTML = `Logged Items (${meals.length})`
        }
        else {
            document.getElementById('clear-foodlog').classList.add('hidden')
            document.querySelector('.countt').innerHTML = `Logged Items (${meals.length})`
        }
        document.getElementById('logged-items-list').innerHTML =
            meals.length > 0 ? recipe.displayLoggedItems(meals) : '<p class="text-gray-500 text-center py-8">No meals logged today</p>'
    })

    document.getElementById('clear-foodlog').addEventListener('click', () => {
        Swal.fire({
            title: "Clear Today's Log?",
            html: `This will remove all logged food items for today.`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, clear it!",
            confirmButtonColor: "#ef4444",
            cancelButtonColor: "#64748b",
        }).then((result) => {
            if (result.isConfirmed) {
                foodLog.clearAll()
                updateTodayNutrition()
                document.getElementById('logged-items-list').innerHTML = '<p class="text-gray-500 text-center py-8">No meals logged today</p>'
                document.getElementById('clear-foodlog').classList.add('hidden')
                document.getElementById('weekly-chart').innerHTML = recipe.displayWeeklyOverview(foodLog.getMeals())

                Swal.fire({
                    title: "Cleared!",
                    text: "Your food log has been cleared.",
                    icon: "success",
                    showConfirmButton: false,
                    timer: 2000
                })
                Toastify({
                    text: "Today's log cleared",
                    duration: 2000,
                    gravity: "bottom",
                    position: "right",
                    style: {
                        background: "#10b981",
                    }
                }).showToast()
            }
        });
    })

    document.getElementById('all-cuisines-btn').addEventListener('click', async () => {
        let data = []
        data = await meal.getAllRecipes()
        elements.allRecipes.innerHTML = recipe.displayAllRecipe(data)
        document.getElementById('recipes-count').innerHTML = `Showing ${data.length} recipes`
    })

    document.getElementById('areas').addEventListener('click', async (e) => {
        const btn = e.target.closest('button')
        if (!btn || btn.id === 'all-cuisines-btn') return
        const areaName = btn.textContent.trim()
        const data = await meal.getRecipesByArea(areaName)
        elements.allRecipes.innerHTML = recipe.displayAllRecipe(data)
    })

    const myRandom = await meal.getAllRecipes()
    elements.allRecipes.innerHTML = recipe.displayAllRecipe(myRandom)
    document.getElementById('recipes-count').innerHTML = `Showing ${myRandom.length} recipes`

    const searchInputProd = document.getElementById('product-search-input')
    const searchBtn = document.getElementById('search-product-btn')
    searchBtn.addEventListener('click', async () => {
        const trem = searchInputProd.value.trim()
        if (!trem) return
        const data = await meal.getProduct(trem)
        document.getElementById('products-grid').innerHTML = recipe.displayProduct(data)
        // document.getElementById('products-grid').innerHTML = `Showing ${data.length} recipes`
    })

    const searchBarcode = document.getElementById('barcode-input')
    const searchBarcodeBtn = document.getElementById('lookup-barcode-btn')
    searchBarcodeBtn.addEventListener('click', async () => {
        const trem = searchBarcode.value.trim()
        if (!trem) return
        const data = await meal.getProductByBarcode(trem)
        document.getElementById('products-grid').innerHTML = recipe.displayProduct([data])
    })

    document.getElementById('products-grid').addEventListener('click', async (e) => {
        const ProductDetails = e.target.closest('.product-card')
        if (!ProductDetails) return
        const product = {
            name: ProductDetails.dataset.name,
            brand: ProductDetails.dataset.brand,
            image: ProductDetails.dataset.image,
            nutritionGrade: ProductDetails.dataset.grade,
            novaGroup: ProductDetails.dataset.nova,
            nutrients: {
                calories: ProductDetails.dataset.calories,
                protein: ProductDetails.dataset.protein,
                carbs: ProductDetails.dataset.carbs,
                fat: ProductDetails.dataset.fat,
                sugar: ProductDetails.dataset.sugar,
            }
        }
        document.body.insertAdjacentHTML('beforeend', recipe.displayProductModal(product))
        document.getElementById('log-food-btn').addEventListener('click', () => {
            foodLog.addMeal({
                id: product.name,
                name: product.name,
                thumbnail: product.image,
                category: 'Product',
                calories: product.nutrients.calories,
                protein: product.nutrients.protein,
                carbs: product.nutrients.carbs,
                fat: product.nutrients.fat,
                servings: 1
            })
            document.querySelector('.myEnd ').remove()
            document.getElementById('logged-items-list').innerHTML = recipe.displayLoggedItems(foodLog.getMeals())
            Toastify({
                text: `${product.name} logged to your daily intake! 📝`,
                duration: 3000,
                gravity: "bottom",
                position: "right",
                style: {
                    background: "#10b981",
                }
            }).showToast()
        })
        document.getElementById('close-product-modal-2').addEventListener('click', (e) => {
            document.querySelector('.myEnd').remove()
        })
        document.getElementById('close-product-modal').addEventListener('click', (e) => {
            document.querySelector('.myEnd').remove()
        })
        document.querySelector('.myEnd').addEventListener('click', (e) => {
            if (e.target === document.querySelector('.myEnd')) {
                document.querySelector('.myEnd').remove()
            }
        })

    })

    const categorieProduct = await meal.getProductCategory()
    document.getElementById('product-categories').innerHTML = recipe.displaAllCategProduct(categorieProduct)

    document.getElementById('product-categories').addEventListener('click', async (e) => {
        const myCard = e.target.closest(".product-category-btn")
        if (!myCard) return
        const categoryProduct = myCard.dataset.category
        const data = await meal.getProdByCateg(categoryProduct)
        if (data && data.length > 0) {
            document.getElementById('products-grid').innerHTML = recipe.displayProduct(data)
        } else {
            document.getElementById('products-grid').innerHTML = '<p class="text-gray-500 text-center py-8">No products found</p>'
        }
    })

    function updateTodayNutrition() {
        const meals = foodLog.getMeals()
        const today = new Date().toLocaleDateString()
        const todayMeals = meals.filter(m => m.date === today)

        const totalCal = todayMeals.reduce((sum, m) => sum + (parseFloat(m.calories) || 0), 0)
        const totalProtein = todayMeals.reduce((sum, m) => sum + (parseFloat(m.protein) || 0), 0)
        const totalCarbs = todayMeals.reduce((sum, m) => sum + (parseFloat(m.carbs) || 0), 0)
        const totalFat = todayMeals.reduce((sum, m) => sum + (parseFloat(m.fat) || 0), 0)

        const goalCal = 2000, goalProtein = 50, goalCarbs = 250, goalFat = 65

        const spans = document.querySelectorAll('#myProgress .text-sm.text-gray-500')
        spans[0].textContent = `${totalCal} / ${goalCal} kcal`
        spans[1].textContent = `${totalProtein} / ${goalProtein} g`
        spans[2].textContent = `${totalCarbs} / ${goalCarbs} g`
        spans[3].textContent = `${totalFat} / ${goalFat} g`

        const bars = document.querySelectorAll('#myProgress .h-2\\.5:not(.bg-gray-200)')
        bars[0].style.width = `${Math.min(totalCal / goalCal * 100, 100)}%`
        bars[1].style.width = `${Math.min(totalProtein / goalProtein * 100, 100)}%`
        bars[2].style.width = `${Math.min(totalCarbs / goalCarbs * 100, 100)}%`
        bars[3].style.width = `${Math.min(totalFat / goalFat * 100, 100)}%`
    }
}
init()
