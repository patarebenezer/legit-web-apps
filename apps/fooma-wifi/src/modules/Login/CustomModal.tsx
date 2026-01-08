import Image from 'next/image'
import * as SVG from '@/configs/Svgs'
import { useState } from 'react'

import TextField from '@mui/material/TextField'
import InputAdornment from '@mui/material/InputAdornment'

import { PropsCountryCode, PropsCountryCodes } from './types'
import { Modal } from '@mui/material'

const CountryCodes = ({ value, onChange, open, onClose, data }: PropsCountryCodes) => {
  const [searchValue, setSearchValue] = useState('')

  const getData = () => {
    const searchLowerCase = searchValue.toLowerCase()
    return data?.filter((c: PropsCountryCode) => {
      const nameLower = c.name.toLowerCase()
      const codeLower = c.code.toLowerCase()
      return nameLower.includes(searchLowerCase) || codeLower.includes(searchLowerCase)
    })
  }

  const handleClose = () => {
    onClose()
    setSearchValue('')
  }

  return (
    <Modal open={open} onClose={handleClose} sx={{ height: '100vh', overflowY: 'scroll' }}>
      <div className='relative w-full min-h-screen mx-auto bg-scaffold-100'>
        <div className='sticky top-0 flex gap-2 items-center p-3 z-10 bg-scaffold-100'>
          <div className='flex-none w-6 h-6 rotate-180' onClick={handleClose}>
            <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
          </div>
          <div className='text-white-100 font-semibold text-base leading-6'>Country Code</div>
        </div>
        <Image src={SVG.ChevronRight} alt='' width={24} height={24} className='invisible' />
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
              <Image src={`data:image/png;base64,${item.flag}`} alt={item.name} width={32} height={32} />

              <div className='text-white-80 font-semibold text-base leading-6'>{`${item.name} ${item.code}`}</div>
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
      </div>
    </Modal>
  )
}

type PropsCustomModal = {
  CountryCodes: typeof CountryCodes
}

const CustomModal = {
  CountryCodes
} as PropsCustomModal

export default CustomModal
