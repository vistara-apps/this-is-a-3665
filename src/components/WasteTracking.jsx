import React from 'react'
import { TrendingDown, DollarSign, Leaf, ChefHat, Calendar, Award } from 'lucide-react'
import { usePantry } from '../contexts/PantryContext'
import Card from './ui/Card'

const WasteTracking = () => {
  const { state } = usePantry()
  const { wasteTracking, pantryItems, mealPlans, receipts } = state

  // Calculate additional metrics
  const totalItemsTracked = pantryItems.length
  const totalReceipts = receipts.length
  const averageMealPlanSavings = mealPlans.length > 0 
    ? (wasteTracking.savedMoney / mealPlans.length) 
    : 0

  const usageRate = totalItemsTracked > 0 
    ? ((totalItemsTracked - pantryItems.filter(item => {
        const daysUntilExpiry = Math.ceil((new Date(item.expirationDate) - new Date()) / (1000 * 60 * 60 * 24))
        return daysUntilExpiry < 0
      }).length) / totalItemsTracked * 100)
    : 100

  const stats = [
    {
      title: 'Money Saved',
      value: `$${wasteTracking.savedMoney.toFixed(2)}`,
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      description: 'By reducing food waste through smart meal planning'
    },
    {
      title: 'Meals Created',
      value: wasteTracking.mealsCreated,
      icon: ChefHat,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      description: 'AI-generated recipes using your ingredients'
    },
    {
      title: 'Usage Rate',
      value: `${usageRate.toFixed(1)}%`,
      icon: TrendingDown,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      description: 'Of ingredients used before expiring'
    },
    {
      title: 'Items Tracked',
      value: totalItemsTracked,
      icon: Leaf,
      color: 'text-accent',
      bgColor: 'bg-orange-100',
      description: 'Total grocery items managed in your pantry'
    }
  ]

  const achievements = [
    {
      title: 'First Recipe',
      description: 'Generated your first AI meal plan',
      unlocked: mealPlans.length >= 1,
      icon: ChefHat
    },
    {
      title: 'Money Saver',
      description: 'Saved $10 through waste reduction',
      unlocked: wasteTracking.savedMoney >= 10,
      icon: DollarSign
    },
    {
      title: 'Meal Master',
      description: 'Created 10 AI-generated meals',
      unlocked: wasteTracking.mealsCreated >= 10,
      icon: Award
    },
    {
      title: 'Eco Warrior',
      description: 'Maintained 90%+ ingredient usage rate',
      unlocked: usageRate >= 90,
      icon: Leaf
    },
    {
      title: 'Organized',
      description: 'Uploaded 5 receipts',
      unlocked: totalReceipts >= 5,
      icon: Calendar
    },
    {
      title: 'Zero Waste Hero',
      description: 'Saved $50 through smart planning',
      unlocked: wasteTracking.savedMoney >= 50,
      icon: TrendingDown
    }
  ]

  const monthlyData = [
    { month: 'Jan', savings: 15.50, meals: 8 },
    { month: 'Feb', savings: 22.30, meals: 12 },
    { month: 'Mar', savings: 18.90, meals: 10 },
    { month: 'Apr', savings: wasteTracking.savedMoney, meals: wasteTracking.mealsCreated }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Waste Tracking & Savings</h1>
        <p className="text-text-secondary">
          See your positive impact on the environment and your wallet
        </p>
      </div>

      {/* Main Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="p-6">
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div className="flex-1">
                  <p className="text-2xl font-bold text-text-primary">
                    {stat.value}
                  </p>
                  <p className="text-sm font-medium text-text-secondary">
                    {stat.title}
                  </p>
                  <p className="text-xs text-text-secondary mt-1">
                    {stat.description}
                  </p>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Environmental Impact */}
      <Card className="p-6 mb-8">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Environmental Impact</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Leaf className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">CO₂ Reduced</h3>
            <p className="text-2xl font-bold text-green-600">
              {(wasteTracking.savedMoney * 0.8).toFixed(1)} lbs
            </p>
            <p className="text-sm text-text-secondary">Estimated carbon footprint reduction</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <TrendingDown className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">Waste Prevented</h3>
            <p className="text-2xl font-bold text-blue-600">
              {(wasteTracking.savedMoney * 0.6).toFixed(1)} lbs
            </p>
            <p className="text-sm text-text-secondary">Food waste diverted from landfills</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <DollarSign className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">Annual Projection</h3>
            <p className="text-2xl font-bold text-purple-600">
              ${(wasteTracking.savedMoney * 12).toFixed(2)}
            </p>
            <p className="text-sm text-text-secondary">Projected yearly savings</p>
          </div>
        </div>
      </Card>

      {/* Achievements */}
      <Card className="p-6 mb-8">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Achievements</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <div
                key={index}
                className={`p-4 rounded-lg border-2 transition-colors ${
                  achievement.unlocked
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${
                    achievement.unlocked ? 'bg-primary/10' : 'bg-gray-200'
                  }`}>
                    <Icon className={`h-5 w-5 ${
                      achievement.unlocked ? 'text-primary' : 'text-gray-400'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold ${
                      achievement.unlocked ? 'text-text-primary' : 'text-text-secondary'
                    }`}>
                      {achievement.title}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {achievement.description}
                    </p>
                  </div>
                  {achievement.unlocked && (
                    <div className="text-primary">
                      <Award className="h-5 w-5" />
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Card>

      {/* Monthly Trends */}
      <Card className="p-6">
        <h2 className="text-xl font-semibold text-text-primary mb-4">Monthly Trends</h2>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-text-primary mb-3">Money Saved by Month</h3>
              <div className="space-y-2">
                {monthlyData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">{data.month}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${Math.min((data.savings / 50) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-text-primary w-12">
                        ${data.savings.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-text-primary mb-3">Meals Created by Month</h3>
              <div className="space-y-2">
                {monthlyData.map((data, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">{data.month}</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-32 bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${Math.min((data.meals / 20) * 100, 100)}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-text-primary w-8">
                        {data.meals}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tips */}
      <Card className="p-6 mt-8 bg-blue-50 border-blue-200">
        <h2 className="text-xl font-semibold text-blue-800 mb-4">Tips to Maximize Savings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ul className="space-y-2 text-sm text-blue-700">
            <li>• Upload receipts regularly to track all purchases</li>
            <li>• Generate meal plans weekly to use expiring items</li>
            <li>• Use ingredients in order of expiration date</li>
          </ul>
          <ul className="space-y-2 text-sm text-blue-700">
            <li>• Create shopping lists from meal plans to avoid overbuying</li>
            <li>• Check your pantry before grocery shopping</li>
            <li>• Try new AI-suggested recipes to use up ingredients</li>
          </ul>
        </div>
      </Card>
    </div>
  )
}

export default WasteTracking