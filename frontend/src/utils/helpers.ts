export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export const getDifficultyColor = (difficulty: string): string => {
  switch (difficulty) {
    case 'EASY':
      return 'bg-green-100 text-green-800'
    case 'MEDIUM':
      return 'bg-yellow-100 text-yellow-800'
    case 'HARD':
      return 'bg-red-100 text-red-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'ACCEPTED':
      return 'text-green-600'
    case 'WRONG_ANSWER':
      return 'text-red-600'
    case 'RUNTIME_ERROR':
      return 'text-red-600'
    case 'TIME_LIMIT_EXCEEDED':
      return 'text-orange-600'
    case 'PENDING':
      return 'text-blue-600'
    default:
      return 'text-gray-600'
  }
}
