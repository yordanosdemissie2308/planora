export const format = new Intl.NumberFormat('en-US')

export const currency = (value: number) => `$${format.format(value)}`

export const relativeDate = (days: number) => {
  const date = new Date()
  date.setDate(date.getDate() + days)
  return date
}

export const dateText = (days: number) => relativeDate(days).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export const when = (age: number) => {
  const date = new Date()
  date.setDate(date.getDate() - age)
  return date.toLocaleDateString('en', { month: 'short', day: 'numeric', year: 'numeric' })
}
