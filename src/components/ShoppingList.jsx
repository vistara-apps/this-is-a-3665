import React, { useState } from 'react'
import { ShoppingCart, Plus, Check, Trash2, Edit2 } from 'lucide-react'
import { usePantry } from '../contexts/PantryContext'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const ShoppingList = () => {
  const { state, dispatch } = usePantry()
  const { shoppingLists, mealPlans, pantryItems } = state
  const [currentList, setCurrentList] = useState(null)
  const [newItem, setNewItem] = useState('')
  const [editingItem, setEditingItem] = useState(null)

  const createListFromMealPlan = (mealPlan) => {
    const allNeededIngredients = []
    
    mealPlan.recipes.forEach(recipe => {
      recipe.ingredients.forEach(ingredient => {
        // Check if we already have this ingredient in pantry
        const inPantry = pantryItems.some(item => 
          item.name.toLowerCase().includes(ingredient.toLowerCase()) ||
          ingredient.toLowerCase().includes(item.name.toLowerCase())
        )
        
        if (!inPantry && !allNeededIngredients.some(item => item.name === ingredient)) {
          allNeededIngredients.push({
            id: Date.now() + Math.random(),
            name: ingredient,
            completed: false,
            fromRecipe: recipe.name
          })
        }
      })
    })

    const newList = {
      id: Date.now(),
      name: `Meal Plan Shopping List`,
      createdAt: new Date().toISOString(),
      items: allNeededIngredients,
      fromMealPlan: true
    }

    setCurrentList(newList)
  }

  const createEmptyList = () => {
    const newList = {
      id: Date.now(),
      name: 'New Shopping List',
      createdAt: new Date().toISOString(),
      items: [],
      fromMealPlan: false
    }
    setCurrentList(newList)
  }

  const addItem = () => {
    if (!newItem.trim() || !currentList) return

    const item = {
      id: Date.now(),
      name: newItem.trim(),
      completed: false
    }

    setCurrentList({
      ...currentList,
      items: [...currentList.items, item]
    })
    setNewItem('')
  }

  const toggleItem = (itemId) => {
    setCurrentList({
      ...currentList,
      items: currentList.items.map(item =>
        item.id === itemId ? { ...item, completed: !item.completed } : item
      )
    })
  }

  const deleteItem = (itemId) => {
    setCurrentList({
      ...currentList,
      items: currentList.items.filter(item => item.id !== itemId)
    })
  }

  const editItem = (itemId, newName) => {
    setCurrentList({
      ...currentList,
      items: currentList.items.map(item =>
        item.id === itemId ? { ...item, name: newName } : item
      )
    })
    setEditingItem(null)
  }

  const saveList = () => {
    if (currentList) {
      dispatch({ type: 'ADD_SHOPPING_LIST', payload: currentList })
      setCurrentList(null)
    }
  }

  const completedCount = currentList ? currentList.items.filter(item => item.completed).length : 0
  const totalCount = currentList ? currentList.items.length : 0
  const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Shopping Lists</h1>
        <p className="text-text-secondary">
          Create smart shopping lists from meal plans or build custom lists
        </p>
      </div>

      {!currentList ? (
        <div className="space-y-6">
          {/* Create New List Options */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Create New Shopping List</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border border-gray-200 rounded-lg hover:border-primary transition-colors">
                <h3 className="font-semibold text-text-primary mb-2">From Meal Plan</h3>
                <p className="text-sm text-text-secondary mb-4">
                  Generate a shopping list based on missing ingredients from your meal plans
                </p>
                {mealPlans.length > 0 ? (
                  <div className="space-y-2">
                    {mealPlans.slice(-3).reverse().map((plan, index) => (
                      <Button
                        key={index}
                        variant="outline"
                        onClick={() => createListFromMealPlan(plan)}
                        className="w-full justify-start"
                      >
                        <ShoppingCart className="h-4 w-4 mr-2" />
                        Meal Plan #{mealPlans.length - index} ({plan.recipes.length} recipes)
                      </Button>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-text-secondary">
                    No meal plans available. Create a meal plan first.
                  </p>
                )}
              </div>

              <div className="p-4 border border-gray-200 rounded-lg hover:border-primary transition-colors">
                <h3 className="font-semibold text-text-primary mb-2">Custom List</h3>
                <p className="text-sm text-text-secondary mb-4">
                  Start with an empty list and add items manually
                </p>
                <Button onClick={createEmptyList} className="w-full">
                  <Plus className="h-4 w-4 mr-2" />
                  Create Empty List
                </Button>
              </div>
            </div>
          </Card>

          {/* Previous Shopping Lists */}
          {shoppingLists.length > 0 && (
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-4">Previous Shopping Lists</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {shoppingLists.slice(-6).reverse().map((list) => {
                  const completed = list.items.filter(item => item.completed).length
                  const total = list.items.length
                  return (
                    <Card key={list.id} className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-text-primary">{list.name}</h3>
                        <span className="text-sm text-text-secondary">
                          {completed}/{total}
                        </span>
                      </div>
                      <p className="text-sm text-text-secondary mb-2">
                        Created {new Date(list.createdAt).toLocaleDateString()}
                      </p>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
                        ></div>
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {/* Current List Header */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-semibold text-text-primary">{currentList.name}</h2>
                <p className="text-text-secondary">
                  {completedCount} of {totalCount} items completed
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setCurrentList(null)}>
                  Cancel
                </Button>
                <Button onClick={saveList}>
                  Save List
                </Button>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div
                className="bg-primary h-2 rounded-full transition-all"
                style={{ width: `${progressPercentage}%` }}
              ></div>
            </div>

            {/* Add Item Input */}
            <div className="flex gap-3">
              <Input
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                placeholder="Add new item..."
                onKeyPress={(e) => e.key === 'Enter' && addItem()}
                className="flex-1"
              />
              <Button onClick={addItem}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </Card>

          {/* Shopping List Items */}
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-text-primary mb-4">Shopping Items</h3>
            {currentList.items.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <p className="text-text-secondary">
                  Your shopping list is empty. Add some items above.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {currentList.items.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center space-x-3 p-3 rounded-lg border transition-colors ${
                      item.completed
                        ? 'bg-green-50 border-green-200'
                        : 'bg-white border-gray-200 hover:border-primary'
                    }`}
                  >
                    <button
                      onClick={() => toggleItem(item.id)}
                      className={`flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                        item.completed
                          ? 'bg-primary border-primary'
                          : 'border-gray-300 hover:border-primary'
                      }`}
                    >
                      {item.completed && <Check className="h-3 w-3 text-white" />}
                    </button>

                    <div className="flex-1">
                      {editingItem === item.id ? (
                        <Input
                          value={item.name}
                          onChange={(e) => editItem(item.id, e.target.value)}
                          onBlur={() => setEditingItem(null)}
                          onKeyPress={(e) => e.key === 'Enter' && setEditingItem(null)}
                          autoFocus
                        />
                      ) : (
                        <div>
                          <span className={`${item.completed ? 'line-through text-text-secondary' : 'text-text-primary'}`}>
                            {item.name}
                          </span>
                          {item.fromRecipe && (
                            <p className="text-xs text-text-secondary">
                              For: {item.fromRecipe}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    <div className="flex space-x-2">
                      <button
                        onClick={() => setEditingItem(item.id)}
                        className="text-text-secondary hover:text-primary"
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteItem(item.id)}
                        className="text-text-secondary hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}

export default ShoppingList