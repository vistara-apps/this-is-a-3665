import React, { createContext, useContext, useReducer, useEffect } from 'react'

const PantryContext = createContext()

const initialState = {
  pantryItems: [],
  receipts: [],
  mealPlans: [],
  shoppingLists: [],
  wasteTracking: {
    savedMoney: 0,
    reducedWaste: 0,
    mealsCreated: 0
  }
}

function pantryReducer(state, action) {
  switch (action.type) {
    case 'ADD_PANTRY_ITEMS':
      return {
        ...state,
        pantryItems: [...state.pantryItems, ...action.payload]
      }
    case 'UPDATE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.map(item =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item
        )
      }
    case 'REMOVE_PANTRY_ITEM':
      return {
        ...state,
        pantryItems: state.pantryItems.filter(item => item.id !== action.payload)
      }
    case 'ADD_RECEIPT':
      return {
        ...state,
        receipts: [...state.receipts, action.payload]
      }
    case 'ADD_MEAL_PLAN':
      return {
        ...state,
        mealPlans: [...state.mealPlans, action.payload]
      }
    case 'ADD_SHOPPING_LIST':
      return {
        ...state,
        shoppingLists: [...state.shoppingLists, action.payload]
      }
    case 'UPDATE_WASTE_TRACKING':
      return {
        ...state,
        wasteTracking: { ...state.wasteTracking, ...action.payload }
      }
    case 'LOAD_STATE':
      return action.payload
    default:
      return state
  }
}

export function PantryProvider({ children }) {
  const [state, dispatch] = useReducer(pantryReducer, initialState)

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('pantrypal-state')
    if (savedState) {
      dispatch({ type: 'LOAD_STATE', payload: JSON.parse(savedState) })
    }
  }, [])

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('pantrypal-state', JSON.stringify(state))
  }, [state])

  return (
    <PantryContext.Provider value={{ state, dispatch }}>
      {children}
    </PantryContext.Provider>
  )
}

export function usePantry() {
  const context = useContext(PantryContext)
  if (!context) {
    throw new Error('usePantry must be used within a PantryProvider')
  }
  return context
}