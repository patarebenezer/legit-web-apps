import { IPropsContactCustomer } from '../types'

export const removeEmptyFields = (contacts: IPropsContactCustomer[]) => {
  return contacts.filter(contact => {
    const entries = Object.entries(contact)
    for (const [_, value] of entries) {
      if (Boolean(value)) return true
    }
    return false
  })
}
