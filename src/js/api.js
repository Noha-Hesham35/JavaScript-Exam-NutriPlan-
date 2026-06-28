export default class Api {
    async getRecipes() {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/areas`)
            let data = await response.json()
            let allData = await data.results
            console.log(allData);
            return allData
        } catch (error) {
            console.log(error);
        }
    }

    async getRecipesCate() {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/categories`)
            let data = await response.json()
            let allData = await data.results
            console.log(allData);
            return allData
        } catch (error) {
            console.log(error);
        }
    }

    async getRecipesByCategory(category) {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?category=${category}&page=1&limit=25`)
            let data = await response.json()
            let allData = await data.results
            console.log(allData);
            return allData
        } catch (error) {
            console.log(error);
        }
    }

    async getDetails(id) {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/${id}`)
            let data = await response.json()
            let allData = await data.result
            console.log('yppppppppppppp', allData);
            return allData
        } catch (error) {
            console.log(error);
        }
    }

    async getNutrition(recipeName, ingredients) {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/nutrition/analyze`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'x-api-key': 'aIXp96bw2qsQNd2jnF2Ghol1azGWOWFvNmFcvgfl'
                },
                body: JSON.stringify({
                    recipeName: recipeName,
                    ingredients: ingredients
                })
            })
            let data = await response.json()
            console.log(data);
            return data
        } catch (error) {
            console.log(error);
        }
    }

    async getProductByBarcode(barcode) {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/products/barcode/${barcode}`)
            let data = await response.json()
            console.log(data);
            let allData = await data.result
            console.log(allData);
            return allData
        } catch (error) {
            console.log(error);
        }
    }

    async getProduct(name) {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/products/search?q=${name}&page=1&limit=24`)
            let data = await response.json()
            console.log(data);

            let allData = await data.results
            console.log(allData);
            return allData
        } catch (error) {
            console.log(error);
        }
    }

    async getProductCategory() {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/products/categories`)
            let data = await response.json()
            console.log(data);
            let allData = await data.results
            console.log(allData);
            return allData
        } catch (error) {
            console.log(error);
        }
    }

    async getProdByCateg(categoriName) {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/products/category/${categoriName}`)
            let data = await response.json()
            let allData = await data.results
            console.log(allData);
            console.log('nonoooooooo');

            return allData
        } catch (error) {
            console.log(error);
        }
    }

    async getAllRecipes() {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/random?count=25`)
            let data = await response.json()
            return data.results
        } catch (error) {
            console.log(error)
        }
    }

    async getRecipesByArea(area) {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/filter?area=${area}&page=1&limit=25`)
            let data = await response.json()
            console.log(data);
            let allData = await data.results
            console.log(allData);
            return allData
        } catch (error) {
            console.log(error);
        }
    }

    async getSearchMeal(query) {
        try {
            const response = await fetch(`https://nutriplan-api.vercel.app/api/meals/search?q=${query}`)
            let data = await response.json()
            let allData = await data.results
            console.log(allData);
            return allData
        } catch (error) {
            console.log(error);
        }
    }

}