import React from 'react'
import { Menu, ChefHat, Package, Upload, Calendar, ShoppingCart, TrendingDown, User } from 'lucide-react'

const Header = ({ activeTab, onTabChange }) => {
  const navigation = [
    { id: 'dashboard', label: 'Dashboard', icon: Menu },
    { id: 'upload', label: 'Upload', icon: Upload },
    { id: 'pantry', label: 'Pantry', icon: Package },
    { id: 'meals', label: 'Meals', icon: ChefHat },
    { id: 'shopping', label: 'Shopping', icon: ShoppingCart },
    { id: 'waste', label: 'Savings', icon: TrendingDown }
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-effect shadow-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <ChefHat className="h-8 w-8 text-primary" />
            <span className="text-xl font-semibold text-text-primary">PantryPal AI</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-1">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === item.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/50'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              )
            })}
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <select
              value={activeTab}
              onChange={(e) => onTabChange(e.target.value)}
              className="bg-white border border-gray-300 rounded-md px-3 py-2 text-sm"
            >
              {navigation.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          {/* User Menu */}
          <div className="flex items-center">
            <button className="p-2 rounded-full text-text-secondary hover:text-text-primary hover:bg-white/50">
              <User className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header