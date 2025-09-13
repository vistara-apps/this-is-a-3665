import React, { useState } from 'react'
import { Package, Calendar, AlertTriangle, Plus, Search, Filter } from 'lucide-react'
import { usePantry } from '../contexts/PantryContext'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const PantryManagement = () => {
  const { state, dispatch } = usePantry()
  const { pantryItems } = state
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [showAddForm, setShowAddForm] = useState(false)
  const [newItem, setNewItem] = useState({
    name: '',
    quantity: '',
    expirationDate: ''
  })

  const getStatusColor = (item) => {
    const expiryDate = new Date(item.expirationDate)
    const today = new Date()
    const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24))

    if (daysUntilExpiry < 0) return 'text-red-600 bg-red-100'
    if (daysUntilExpiry <= 3) return 'text-orange-600 bg-orange-100'
    if (daysUntilExpiry <= 7) return 'text-yellow-600 bg-yellow-100'
    return 'text-green-600 bg-green-100'
  }

  const getStatusText = (item) => {
    const expiryDate = new Date(item.expirationDate)
    const today = new Date()
    const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24))

    if (daysUntilExpiry < 0) return 'Expired'
    if (daysUntilExpiry === 0) return 'Expires today'
    if (daysUntilExpiry === 1) return 'Expires tomorrow'
    if (daysUntilExpiry <= 7) return `Expires in ${daysUntilExpiry} days`
    return 'Fresh'
  }

  const filteredItems = pantryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (filterStatus === 'all') return matchesSearch
    
    const expiryDate = new Date(item.expirationDate)
    const today = new Date()
    const daysUntilExpiry = Math.ceil((expiryDate - today) / (1000 * 60 * 60 * 24))
    
    if (filterStatus === 'fresh') return matchesSearch && daysUntilExpiry > 7
    if (filterStatus === 'expiring') return matchesSearch && daysUntilExpiry <= 7 && daysUntilExpiry >= 0
    if (filterStatus === 'expired') return matchesSearch && daysUntilExpiry < 0
    
    return matchesSearch
  })

  const handleAddItem = () => {
    if (!newItem.name || !newItem.quantity || !newItem.expirationDate) return

    const item = {
      id: Date.now(),
      name: newItem.name,
      quantity: newItem.quantity,
      unit: '',
      expirationDate: newItem.expirationDate,
      addedDate: new Date().toISOString(),
      status: 'in_stock'
    }

    dispatch({ type: 'ADD_PANTRY_ITEMS', payload: [item] })
    setNewItem({ name: '', quantity: '', expirationDate: '' })
    setShowAddForm(false)
  }

  const handleRemoveItem = (itemId) => {
    dispatch({ type: 'REMOVE_PANTRY_ITEM', payload: itemId })
  }

  const statusCounts = {
    all: pantryItems.length,
    fresh: pantryItems.filter(item => {
      const daysUntilExpiry = Math.ceil((new Date(item.expirationDate) - new Date()) / (1000 * 60 * 60 * 24))
      return daysUntilExpiry > 7
    }).length,
    expiring: pantryItems.filter(item => {
      const daysUntilExpiry = Math.ceil((new Date(item.expirationDate) - new Date()) / (1000 * 60 * 60 * 24))
      return daysUntilExpiry <= 7 && daysUntilExpiry >= 0
    }).length,
    expired: pantryItems.filter(item => {
      const daysUntilExpiry = Math.ceil((new Date(item.expirationDate) - new Date()) / (1000 * 60 * 60 * 24))
      return daysUntilExpiry < 0
    }).length
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-text-primary mb-2">Pantry Management</h1>
            <p className="text-text-secondary">Track your ingredients and their freshness</p>
          </div>
          <Button onClick={() => setShowAddForm(true)} className="mt-4 sm:mt-0">
            <Plus className="h-4 w-4 mr-2" />
            Add Item
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="flex-1">
          <Input
            type="text"
            placeholder="Search pantry items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={Search}
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {[
            { key: 'all', label: 'All' },
            { key: 'fresh', label: 'Fresh' },
            { key: 'expiring', label: 'Expiring Soon' },
            { key: 'expired', label: 'Expired' }
          ].map(filter => (
            <button
              key={filter.key}
              onClick={() => setFilterStatus(filter.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                filterStatus === filter.key
                  ? 'bg-primary text-white'
                  : 'bg-white text-text-secondary hover:bg-gray-50 border border-gray-200'
              }`}
            >
              {filter.label} ({statusCounts[filter.key]})
            </button>
          ))}
        </div>
      </div>

      {/* Add Item Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md p-6">
            <h2 className="text-xl font-semibold text-text-primary mb-4">Add Pantry Item</h2>
            <div className="space-y-4">
              <Input
                label="Item Name"
                value={newItem.name}
                onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                placeholder="e.g., Organic Bananas"
              />
              <Input
                label="Quantity"
                value={newItem.quantity}
                onChange={(e) => setNewItem({ ...newItem, quantity: e.target.value })}
                placeholder="e.g., 2 lbs, 1 gallon"
              />
              <Input
                label="Expiration Date"
                type="date"
                value={newItem.expirationDate}
                onChange={(e) => setNewItem({ ...newItem, expirationDate: e.target.value })}
              />
            </div>
            <div className="flex gap-3 mt-6">
              <Button onClick={handleAddItem} className="flex-1">
                Add Item
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  setShowAddForm(false)
                  setNewItem({ name: '', quantity: '', expirationDate: '' })
                }}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Pantry Items Grid */}
      {filteredItems.length === 0 ? (
        <Card className="p-8 text-center">
          <Package className="h-12 w-12 text-text-secondary mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-text-primary mb-2">
            {searchTerm || filterStatus !== 'all' ? 'No items found' : 'Your pantry is empty'}
          </h3>
          <p className="text-text-secondary mb-4">
            {searchTerm || filterStatus !== 'all'
              ? 'Try adjusting your search or filter criteria'
              : 'Start by uploading a receipt or adding items manually'
            }
          </p>
          {!searchTerm && filterStatus === 'all' && (
            <Button onClick={() => setShowAddForm(true)}>
              Add Your First Item
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <Card key={item.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-text-primary mb-1">
                    {item.name}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Quantity: {item.quantity}
                  </p>
                </div>
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="text-text-secondary hover:text-red-600 transition-colors"
                >
                  ×
                </button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-text-secondary" />
                  <span className="text-sm text-text-secondary">
                    Expires {new Date(item.expirationDate).toLocaleDateString()}
                  </span>
                </div>

                <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(item)}`}>
                  {getStatusText(item).includes('Expired') && <AlertTriangle className="h-3 w-3 mr-1" />}
                  {getStatusText(item)}
                </div>

                <div className="text-xs text-text-secondary">
                  Added {new Date(item.addedDate).toLocaleDateString()}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}

export default PantryManagement