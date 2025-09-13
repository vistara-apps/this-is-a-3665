import React from 'react'
import { Upload, Package, ChefHat, TrendingDown, ShoppingCart, Calendar } from 'lucide-react'
import { usePantry } from '../contexts/PantryContext'
import Card from './ui/Card'
import Button from './ui/Button'

const Dashboard = ({ onNavigate }) => {
  const { state } = usePantry()
  const { pantryItems, mealPlans, wasteTracking } = state

  const expiringItems = pantryItems.filter(item => {
    const expiryDate = new Date(item.expirationDate)
    const today = new Date()
    const threeDaysFromNow = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000)
    return expiryDate <= threeDaysFromNow && expiryDate >= today
  })

  const stats = [
    {
      title: 'Items in Pantry',
      value: pantryItems.length,
      icon: Package,
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      title: 'Meal Plans',
      value: mealPlans.length,
      icon: ChefHat,
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      title: 'Money Saved',
      value: `$${wasteTracking.savedMoney.toFixed(2)}`,
      icon: TrendingDown,
      color: 'text-green-600',
      bgColor: 'bg-green-100'
    },
    {
      title: 'Expiring Soon',
      value: expiringItems.length,
      icon: Calendar,
      color: 'text-red-600',
      bgColor: 'bg-red-100'
    }
  ]

  const quickActions = [
    {
      title: 'Upload Receipt',
      description: 'Add new groceries to your pantry',
      icon: Upload,
      action: () => onNavigate('upload'),
      color: 'primary'
    },
    {
      title: 'Generate Meal Plan',
      description: 'Create meals with your ingredients',
      icon: ChefHat,
      action: () => onNavigate('meals'),
      color: 'accent'
    },
    {
      title: 'Create Shopping List',
      description: 'Plan your next grocery trip',
      icon: ShoppingCart,
      action: () => onNavigate('shopping'),
      color: 'primary'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">
          Welcome to PantryPal AI
        </h1>
        <p className="text-text-secondary">
          Never waste food again. Eat smarter with your groceries.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-text-secondary">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-semibold text-text-primary">
                    {stat.value}
                  </p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {quickActions.map((action, index) => {
          const Icon = action.icon
          return (
            <Card key={index} className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={action.action}>
              <div className="flex items-start space-x-4">
                <div className={`p-3 rounded-lg ${action.color === 'primary' ? 'bg-primary/10' : 'bg-accent/10'}`}>
                  <Icon className={`h-6 w-6 ${action.color === 'primary' ? 'text-primary' : 'text-accent'}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-text-primary mb-1">
                    {action.title}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {action.description}
                  </p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Expiring Items Alert */}
      {expiringItems.length > 0 && (
        <Card className="p-6 border-l-4 border-red-500 bg-red-50">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-red-800 mb-1">
                Items Expiring Soon
              </h3>
              <p className="text-red-600 text-sm mb-2">
                {expiringItems.length} items expire within 3 days
              </p>
              <div className="space-y-1">
                {expiringItems.slice(0, 3).map((item, index) => (
                  <p key={index} className="text-sm text-red-700">
                    • {item.name} (expires {new Date(item.expirationDate).toLocaleDateString()})
                  </p>
                ))}
                {expiringItems.length > 3 && (
                  <p className="text-sm text-red-700">
                    + {expiringItems.length - 3} more items
                  </p>
                )}
              </div>
            </div>
            <Button variant="outline" onClick={() => onNavigate('meals')}>
              Create Meal Plan
            </Button>
          </div>
        </Card>
      )}

      {/* Recent Activity */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Recent Activity</h2>
        <Card className="p-6">
          {state.receipts.length === 0 && pantryItems.length === 0 ? (
            <div className="text-center py-8">
              <Package className="h-12 w-12 text-text-secondary mx-auto mb-4" />
              <p className="text-text-secondary mb-4">
                No activity yet. Start by uploading your first receipt!
              </p>
              <Button onClick={() => onNavigate('upload')}>
                Upload Receipt
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {state.receipts.slice(-3).reverse().map((receipt, index) => (
                <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                  <Upload className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium text-text-primary">
                      Receipt uploaded from {receipt.merchantName}
                    </p>
                    <p className="text-sm text-text-secondary">
                      {new Date(receipt.uploadTimestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}

export default Dashboard