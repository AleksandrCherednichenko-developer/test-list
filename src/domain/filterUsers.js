const SEARCHABLE_FIELDS = ['name', 'email', 'role', 'status']

export function filterUsers(users, query) {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return [...users]
  }

  return users.filter((user) =>
    SEARCHABLE_FIELDS.some((field) =>
      String(user[field] ?? '').toLowerCase().includes(normalizedQuery),
    ),
  )
}
