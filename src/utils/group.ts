import type { Group } from '@/api/users'

export function groupName(groups: Group[], id: number) {
  return groups.find((group) => group.id === id)?.name || ''
}

export function groupColor(groups: Group[], id: number) {
  const name = groupName(groups, id)
  switch (name) {
    case 'superuser':
      return 'accent'
    case 'admin':
      return 'primary darken-3'
    case 'staff':
      return 'primary lighten-1'
    default:
      return ''
  }
}
