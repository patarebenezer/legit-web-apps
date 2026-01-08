import { useEffect } from 'react'

export const useMount = (func: any | undefined) => useEffect(() => func(), [func])
