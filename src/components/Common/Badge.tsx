import React from 'react'

interface BadgeProps {
  text: string
  type?: 'category' | 'urgency'
  urgencyLevel?: '높음' | '보통' | '낮음'
}

export const Badge: React.FC<BadgeProps> = ({ text, type = 'category', urgencyLevel }) => {
  const getStyles = () => {
    if (type === 'urgency') {
      switch (urgencyLevel) {
        case '높음':
          return 'bg-red-100 text-red-700 border-red-200'
        case '보통':
          return 'bg-yellow-100 text-yellow-700 border-yellow-200'
        case '낮음':
          return 'bg-green-100 text-green-700 border-green-200'
        default:
          return 'bg-gray-100 text-gray-700 border-gray-200'
      }
    }
    return 'bg-blue-100 text-blue-700 border-blue-200'
  }

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${getStyles()}`}>
      {text}
    </span>
  )
}
