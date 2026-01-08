import { Dispatch, SetStateAction, useEffect, useState } from 'react'
import { CoreHookMenu } from '@fooma/menu'

import Image from 'next/image'
import * as SVG from '@configs/Svgs'
import * as COMPONENT from '@components/index'
import Modal from '@mui/material/Modal'
import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'

export type PropsCountryCode = {
  name: string
  code: string
  flag: string
}

export type PropsCountryCodes = {
  value: string
  open: boolean
  onChange: Dispatch<SetStateAction<string>>
  onClose: () => void
}

const CountryCodes = ({ value, onChange, open, onClose }: PropsCountryCodes) => {
  // Local State
  const [dataCountryCodes, setDataCountryCodes] = useState<any>([])
  const [searchValue, setSearchValue] = useState('')

  // Query and Mutation
  const SnapshotCountryCodes = CoreHookMenu.useGetCountryCodes()

  const getData = () => {
    return dataCountryCodes?.filter((c: PropsCountryCode) => {
      return c.name.toLowerCase().includes(searchValue) || c.code.toLowerCase().includes(searchValue)
    })
  }

  const handleClose = () => {
    onClose()
    setSearchValue('')
  }

  // Snapshot
  useEffect(() => {
    SnapshotCountryCodes.mutate(undefined as void, {
      onSuccess(response: any) {
        setDataCountryCodes(response?.data?.data || [])
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <Modal open={open} onClose={handleClose} sx={{ height: '100vh', overflowY: 'scroll' }}>
      <COMPONENT.BaseContainer className='bg-scaffold-100'>
        <COMPONENT.PageHeader onBack={handleClose} className='bg-inherit'>
          <div>
            <COMPONENT.TextL variant='white/100' type='bold'>
              Country Code
            </COMPONENT.TextL>
          </div>
          <Image src={SVG.ChevronRight} alt='' width={24} height={24} className='invisible' />
        </COMPONENT.PageHeader>
        <div className='px-5 py-2'>
          <TextField
            focused={false}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <Image src={SVG.Search} alt='search-icon' />
                </InputAdornment>
              )
            }}
            fullWidth
            className='bg-white-12 rounded-full focus:outline-none focus:ring-0'
            placeholder='Search country phone number'
            value={searchValue}
            onChange={e => setSearchValue(e.target.value)}
            sx={{
              input: { color: 'white' },
              label: { color: 'white' }
            }}
          />
        </div>
        <div className='p-5'>
          {getData().map((item: PropsCountryCode) => (
            <div
              className='flex space-x-4 items-center w-full border-b border-white-12 py-2'
              onClick={() => {
                onChange(item.code)
                handleClose()
              }}
            >
              <div className='relative flex-none w-6 h-[18px] rounded-[2px] overflow-hidden'>
                <Image layout='fill' src={`data:image/png;base64,${item.flag}`} alt={item.name} />
              </div>

              <COMPONENT.TextL variant='white/80' type='medium' className='grow'>
                {`${item.name} ${item.code}`}
              </COMPONENT.TextL>
              <Image
                className='justify-self-end rounded-sm'
                src={item.code === value ? SVG.ActiveRadio : SVG.DeactiveRadio}
                alt='radio-button'
                width={32}
                height={32}
              />
            </div>
          ))}
        </div>
      </COMPONENT.BaseContainer>
    </Modal>
  )
}

export default CountryCodes
