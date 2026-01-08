/* React Imports */
import React from 'react'

/* Third Party Imports */
import { RegisterFormPage, UpdateFormPage, ReturnFormPage } from 'src/components'
import { useProductContext } from 'src/hooks'

const FormPage: React.FC = () => {
  /* Hooks */
  const { goodsReceiveFormPageMode } = useProductContext()

  switch (goodsReceiveFormPageMode) {
    case 'edit':
      return <UpdateFormPage />
    case 'return':
      return <ReturnFormPage />
    default:
      return <RegisterFormPage />
  }
}

export default FormPage
