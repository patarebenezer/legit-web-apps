import { useState } from 'react'

export const useModal = (initialMode = false) => {
  const [modalOpen, setModalOpen] = useState<any>(initialMode)
  const toggle = () => setModalOpen(!modalOpen)
  return [modalOpen, setModalOpen, toggle]
}

export default useModal
