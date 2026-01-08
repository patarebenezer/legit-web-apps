/* React Imports */
import React, { useState } from 'react'

/* Third Party Imports */
import { AddItemPage, OutletViewMainEditPage } from '..'
import { IProductListOutlet, TDataInformation } from 'src/types'

type IProps = {
  transferOutId: string
}

const OutletViewEditPage: React.FC<IProps> = props => {
  const { transferOutId } = props

  /* States */
  const [selectedItem, setSelectedItem] = useState<IProductListOutlet | null>(null)
  const [transferReqId, setTransferReqId] = useState<string>('')
  const [isMaintainExpDate, setIsMaintainExpDate] = useState<boolean>(false)
  const [dataInformationm, setDataInformation] = useState<TDataInformation | null>(null)

  /** Func */
  const onHandleMaintainExpDate = (data: boolean) => {
    setIsMaintainExpDate(data)
  }

  return selectedItem ? (
    <AddItemPage
      transferOutId={transferOutId}
      selectedItem={selectedItem}
      setSelectedItem={setSelectedItem}
      transferReqId={transferReqId}
      isMaintainExpDate={isMaintainExpDate}
      dataInformationm={dataInformationm}
    />
  ) : (
    <OutletViewMainEditPage
      transferOutId={transferOutId}
      setSelectedItem={setSelectedItem}
      setTransferReqId={setTransferReqId}
      onHandleMaintainExpDate={onHandleMaintainExpDate}
      setDataInformation={setDataInformation}
    />
  )
}

export default OutletViewEditPage
