import React, { useState } from 'react'
import { ChefHat, Utensils, Clock, Users, Sparkles, RefreshCw } from 'lucide-react'
import { usePantry } from '../contexts/PantryContext'
import Card from './ui/Card'
import Button from './ui/Button'

const MealPlanning = () => {
  const { state, dispatch } = usePantry()
  const { pantryItems, mealPlans } = state
  const [isGenerating, setIsGenerating] = useState(false)
  const [currentMealPlan, setCurrentMealPlan] = useState(null)
  const [preferences, setPreferences] = useState({
    dietary: 'none',
    servings: 4,
    cookingTime: 'any',
    difficulty: 'any'
  })

  // Mock AI meal planning service
  const generateMealPlan = async () => {
    setIsGenerating(true)
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    const availableIngredients = pantryItems.map(item => item.name)
    
    const mockRecipes = [
      {
        id: 1,
        name: 'Banana Oat Pancakes',
        cookTime: 15,
        servings: 4,
        difficulty: 'Easy',
        ingredients: ['Organic Bananas', 'Oats', 'Milk', 'Eggs'],
        missingIngredients: ['Oats', 'Eggs'],
        instructions: [
          'Mash bananas in a bowl',
          'Mix in oats and milk',
          'Cook pancakes in a pan',
          'Serve warm'
        ],
        nutritionScore: 85,
        wasteReduction: '$2.50'
      },
      {
        id: 2,
        name: 'Chicken Broccoli Stir Fry',
        cookTime: 20,
        servings: 4,
        difficulty: 'Medium',
        ingredients: ['Chicken Breast', 'Broccoli', 'Brown Rice', 'Soy Sauce'],
        missingIngredients: ['Soy Sauce'],
        instructions: [
          'Cut chicken into small pieces',
          'Steam broccoli until tender',
          'Stir fry chicken until cooked',
          'Add broccoli and sauce',
          'Serve over rice'
        ],
        nutritionScore: 92,
        wasteReduction: '$5.20'
      },
      {
        id: 3,
        name: 'Greek Yogurt Smoothie Bowl',
        cookTime: 5,
        servings: 2,
        difficulty: 'Easy',
        ingredients: ['Greek Yogurt', 'Organic Bananas', 'Honey'],
        missingIngredients: ['Honey', 'Granola'],
        instructions: [
          'Blend yogurt with banana',
          'Pour into bowl',
          'Top with honey and granola',
          'Enjoy fresh'
        ],
        nutritionScore: 78,
        wasteReduction: '$1.80'
      }
    ]

    const mealPlan = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      recipes: mockRecipes,
      totalSavings: mockRecipes.reduce((sum, recipe) => sum + parseFloat(recipe.wasteReduction.replace('$', '')), 0),
      ingredientsUsed: availableIngredients.length,
      preferences
    }

    setCurrentMealPlan(mealPlan)
    setIsGenerating(false)
  }

  const saveMealPlan = () => {
    if (currentMealPlan) {
      dispatch({ type: 'ADD_MEAL_PLAN', payload: currentMealPlan })
      
      // Update waste tracking
      dispatch({
        type: 'UPDATE_WASTE_TRACKING',
        payload: {
          savedMoney: state.wasteTracking.savedMoney + currentMealPlan.totalSavings,
          mealsCreated: state.wasteTracking.mealsCreated + currentMealPlan.recipes.length
        }
      })
    }
  }

  const availableIngredientsCount = pantryItems.length
  const expiringIngredientsCount = pantryItems.filter(item => {
    const daysUntilExpiry = Math.ceil((new Date(item.expirationDate) - new Date()) / (1000 * 60 * 60 * 24))
    return daysUntilExpiry <= 7 && daysUntilExpiry >= 0
  }).length

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">AI Meal Planning</h1>
        <p className="text-text-secondary">
          Generate personalized recipes using your pantry ingredients
        </p>
      </div>

      {/* Pantry Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <ChefHat className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Available Ingredients</p>
              <p className="text-xl font-semibold text-text-primary">{availableIngredientsCount}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-orange-100 rounded-lg">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Expiring Soon</p>
              <p className="text-xl font-semibold text-text-primary">{expiringIngredientsCount}</p>
            </div>
          </div>
        </Card>
        
        <Card className="p-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-100 rounded-lg">
              <Sparkles className="h-5 w-5 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-text-secondary">Meal Plans Created</p>
              <p className="text-xl font-semibold text-text-primary">{mealPlans.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Preferences */}
      <Card className="p-6 mb-8">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Meal Preferences</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Dietary Restrictions
            </label>
            <select
              value={preferences.dietary}
              onChange={(e) => setPreferences({ ...preferences, dietary: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="none">None</option>
              <option value="vegetarian">Vegetarian</option>
              <option value="vegan">Vegan</option>
              <option value="gluten-free">Gluten Free</option>
              <option value="keto">Keto</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Servings
            </label>
            <select
              value={preferences.servings}
              onChange={(e) => setPreferences({ ...preferences, servings: parseInt(e.target.value) })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value={1}>1 person</option>
              <option value={2}>2 people</option>
              <option value={4}>4 people</option>
              <option value={6}>6 people</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Cooking Time
            </label>
            <select
              value={preferences.cookingTime}
              onChange={(e) => setPreferences({ ...preferences, cookingTime: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="any">Any time</option>
              <option value="quick">Under 15 min</option>
              <option value="medium">15-30 min</option>
              <option value="long">30+ min</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-2">
              Difficulty
            </label>
            <select
              value={preferences.difficulty}
              onChange={(e) => setPreferences({ ...preferences, difficulty: e.target.value })}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              <option value="any">Any level</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Generate Meal Plan */}
      <Card className="p-6 mb-8">
        <div className="text-center">
          {!currentMealPlan && !isGenerating && (
            <div>
              <Sparkles className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                Ready to create your meal plan?
              </h3>
              <p className="text-text-secondary mb-6">
                Our AI will suggest recipes using ingredients from your pantry to minimize waste
              </p>
              <Button onClick={generateMealPlan} size="lg">
                <Sparkles className="h-5 w-5 mr-2" />
                Generate AI Meal Plan
              </Button>
            </div>
          )}

          {isGenerating && (
            <div>
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <h3 className="text-xl font-semibold text-text-primary mb-2">
                Creating your personalized meal plan...
              </h3>
              <p className="text-text-secondary">
                Analyzing your pantry and generating recipes that minimize waste
              </p>
            </div>
          )}
        </div>
      </Card>

      {/* Generated Meal Plan */}
      {currentMealPlan && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-text-primary">Your AI-Generated Meal Plan</h2>
            <div className="flex gap-3">
              <Button variant="outline" onClick={generateMealPlan}>
                <RefreshCw className="h-4 w-4 mr-2" />
                Regenerate
              </Button>
              <Button onClick={saveMealPlan}>
                Save Meal Plan
              </Button>
            </div>
          </div>

          <Card className="p-6 bg-green-50 border-green-200">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-green-100 rounded-lg">
                <Sparkles className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-green-800">
                  Great job! You'll save ${currentMealPlan.totalSavings.toFixed(2)}
                </h3>
                <p className="text-green-600">
                  Using {currentMealPlan.ingredientsUsed} ingredients from your pantry
                </p>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {currentMealPlan.recipes.map((recipe) => (
              <Card key={recipe.id} className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {recipe.name}
                  </h3>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-4 w-4" />
                      <span>{recipe.cookTime} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4" />
                      <span>{recipe.servings} servings</span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium text-text-primary mb-2">Ingredients:</h4>
                  <ul className="space-y-1 text-sm">
                    {recipe.ingredients.map((ingredient, index) => (
                      <li
                        key={index}
                        className={
                          pantryItems.some(item => item.name === ingredient)
                            ? 'text-green-600'
                            : 'text-orange-600'
                        }
                      >
                        • {ingredient}
                        {!pantryItems.some(item => item.name === ingredient) && ' (need to buy)'}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h4 className="font-medium text-text-primary mb-2">Instructions:</h4>
                  <ol className="space-y-1 text-sm text-text-secondary">
                    {recipe.instructions.map((step, index) => (
                      <li key={index}>{index + 1}. {step}</li>
                    ))}
                  </ol>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                      Saves {recipe.wasteReduction}
                    </span>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {recipe.difficulty}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-text-primary">
                    Score: {recipe.nutritionScore}/100
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Previous Meal Plans */}
      {mealPlans.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-text-primary mb-6">Previous Meal Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mealPlans.slice(-6).reverse().map((plan, index) => (
              <Card key={index} className="p-6">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Meal Plan #{mealPlans.length - index}
                  </h3>
                  <p className="text-sm text-text-secondary">
                    Created {new Date(plan.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="space-y-2 text-sm">
                  <p><span className="font-medium">Recipes:</span> {plan.recipes.length}</p>
                  <p><span className="font-medium">Savings:</span> ${plan.totalSavings.toFixed(2)}</p>
                  <p><span className="font-medium">Ingredients used:</span> {plan.ingredientsUsed}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default MealPlanning