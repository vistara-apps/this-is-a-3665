import React, { useState } from 'react'
import { Upload, Camera, FileText, CheckCircle, AlertCircle } from 'lucide-react'
import { usePantry } from '../contexts/PantryContext'
import Card from './ui/Card'
import Button from './ui/Button'

const ReceiptUpload = () => {
  const { dispatch } = usePantry()
  const [uploadStatus, setUploadStatus] = useState('idle') // idle, uploading, success, error
  const [parsedItems, setParsedItems] = useState([])
  const [dragActive, setDragActive] = useState(false)

  // Mock OCR service - simulates parsing receipt text into structured items
  const mockOCRParse = (file) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockItems = [
          { name: 'Organic Bananas', quantity: '2 lbs', estimatedExpiry: '7 days', price: 3.99 },
          { name: 'Whole Milk', quantity: '1 gallon', estimatedExpiry: '5 days', price: 4.29 },
          { name: 'Chicken Breast', quantity: '2 lbs', estimatedExpiry: '3 days', price: 12.99 },
          { name: 'Broccoli', quantity: '1 head', estimatedExpiry: '4 days', price: 2.49 },
          { name: 'Brown Rice', quantity: '2 lbs bag', estimatedExpiry: '365 days', price: 3.79 },
          { name: 'Greek Yogurt', quantity: '32 oz', estimatedExpiry: '14 days', price: 5.99 }
        ]
        resolve(mockItems)
      }, 2000)
    })
  }

  const handleFileUpload = async (file) => {
    if (!file) return

    setUploadStatus('uploading')
    setParsedItems([])

    try {
      // Simulate OCR processing
      const items = await mockOCRParse(file)
      setParsedItems(items)
      setUploadStatus('success')

      // Add receipt to context
      const receipt = {
        id: Date.now(),
        uploadTimestamp: new Date().toISOString(),
        merchantName: 'Sample Store',
        receiptDate: new Date().toISOString(),
        parsedItems: items
      }
      dispatch({ type: 'ADD_RECEIPT', payload: receipt })

    } catch (error) {
      setUploadStatus('error')
      console.error('Upload failed:', error)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragActive(false)
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileUpload(files[0])
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    setDragActive(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setDragActive(false)
  }

  const addToPantry = () => {
    const pantryItems = parsedItems.map(item => ({
      id: Date.now() + Math.random(),
      name: item.name,
      quantity: item.quantity,
      unit: '',
      expirationDate: new Date(Date.now() + parseInt(item.estimatedExpiry) * 24 * 60 * 60 * 1000).toISOString(),
      addedDate: new Date().toISOString(),
      status: 'in_stock',
      price: item.price
    }))

    dispatch({ type: 'ADD_PANTRY_ITEMS', payload: pantryItems })
    setParsedItems([])
    setUploadStatus('idle')
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Upload Receipt</h1>
        <p className="text-text-secondary">
          Upload your grocery receipt to automatically add items to your pantry
        </p>
      </div>

      {/* Upload Area */}
      <Card className="p-8 mb-6">
        <div
          className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
            dragActive
              ? 'border-primary bg-primary/5'
              : 'border-gray-300 hover:border-primary hover:bg-primary/5'
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
        >
          {uploadStatus === 'uploading' ? (
            <div className="space-y-4">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
              <p className="text-lg font-medium text-text-primary">Processing receipt...</p>
              <p className="text-text-secondary">Using AI to extract your grocery items</p>
            </div>
          ) : (
            <div className="space-y-4">
              <Upload className="h-12 w-12 text-primary mx-auto" />
              <div>
                <p className="text-lg font-medium text-text-primary mb-2">
                  Drop your receipt here or click to upload
                </p>
                <p className="text-text-secondary">
                  Supports photos (JPG, PNG) and PDF files
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="primary"
                  onClick={() => document.getElementById('file-input').click()}
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Take Photo
                </Button>
                <Button
                  variant="outline"
                  onClick={() => document.getElementById('file-input').click()}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  Upload File
                </Button>
              </div>
              <input
                id="file-input"
                type="file"
                accept="image/*,.pdf"
                className="hidden"
                onChange={(e) => handleFileUpload(e.target.files[0])}
              />
            </div>
          )}
        </div>
      </Card>

      {/* Upload Status */}
      {uploadStatus === 'success' && parsedItems.length > 0 && (
        <Card className="p-6 mb-6">
          <div className="flex items-center space-x-3 mb-4">
            <CheckCircle className="h-6 w-6 text-green-600" />
            <h2 className="text-xl font-semibold text-text-primary">
              Receipt Processed Successfully!
            </h2>
          </div>
          <p className="text-text-secondary mb-6">
            We found {parsedItems.length} items. Review and confirm to add them to your pantry.
          </p>

          <div className="space-y-3 mb-6">
            {parsedItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <h3 className="font-medium text-text-primary">{item.name}</h3>
                  <p className="text-sm text-text-secondary">
                    {item.quantity} • Expires in {item.estimatedExpiry} • ${item.price}
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-medium text-green-600">
                    ${item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button onClick={addToPantry} className="flex-1">
              Add {parsedItems.length} Items to Pantry
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setParsedItems([])
                setUploadStatus('idle')
              }}
            >
              Cancel
            </Button>
          </div>
        </Card>
      )}

      {uploadStatus === 'error' && (
        <Card className="p-6 border-l-4 border-red-500 bg-red-50">
          <div className="flex items-center space-x-3">
            <AlertCircle className="h-6 w-6 text-red-600" />
            <div>
              <h3 className="text-lg font-semibold text-red-800">Upload Failed</h3>
              <p className="text-red-600">
                There was an error processing your receipt. Please try again.
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Tips */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Tips for Better Results</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium text-text-primary">Photo Quality</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• Ensure good lighting</li>
              <li>• Keep the receipt flat</li>
              <li>• Capture the entire receipt</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-medium text-text-primary">Supported Formats</h4>
            <ul className="text-sm text-text-secondary space-y-1">
              <li>• JPEG, PNG images</li>
              <li>• PDF documents</li>
              <li>• Email receipts (PDF)</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  )
}

export default ReceiptUpload