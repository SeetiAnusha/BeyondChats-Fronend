import React from 'react'
import { useParams } from 'react-router-dom'

function ComparisonPage() {
  const { originalId, enhancedId } = useParams()

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Article Comparison</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Original Article</h2>
          <p className="text-gray-600">Article ID: {originalId}</p>
          {/* Add your original article content here */}
        </div>
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold mb-4">Enhanced Article</h2>
          <p className="text-gray-600">Article ID: {enhancedId}</p>
          {/* Add your enhanced article content here */}
        </div>
      </div>
    </div>
  )
}

export default ComparisonPage