import { IPropsListItems } from '../types'

export const removeEmptyFields = (contacts: IPropsListItems[]) => {
  return contacts.filter(contact => {
    const entries = Object.entries(contact)
    for (const [_, value] of entries) {
      if (Boolean(value)) return true
    }
    return false
  })
}
