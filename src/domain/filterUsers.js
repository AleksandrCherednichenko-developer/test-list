const PARTIAL_MATCH_FIELDS = ['name', 'email']
const EXACT_MATCH_FIELDS = ['role', 'status']

export function filterUsers(users, query) {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return [...users]
  }

  return users.filter((user) => {
    const matchesText = PARTIAL_MATCH_FIELDS.some((field) =>
      String(user[field] ?? '').toLowerCase().includes(normalizedQuery),
    )
    const matchesCategory = EXACT_MATCH_FIELDS.some(
      (field) => String(user[field] ?? '').toLowerCase() === normalizedQuery,
    )

    return matchesText || matchesCategory
  })
}
