import Image from 'next/image'
import TextField from '@mui/material/TextField'
import * as SVG from '@configs/Svgs'

type PropsTextField = {
  openCountryCodes: () => void
  selectedPhoneCode: string | number
  phoneNumber: string
  onChangePhoneNumber: (e: React.ChangeEvent<HTMLInputElement>) => void
}

const PhoneNumberField = ({
  openCountryCodes,
  selectedPhoneCode,
  phoneNumber,
  onChangePhoneNumber
}: PropsTextField) => {
  return (
    <div className='w-full flex mt-5 bg-white-5 border-b border-white-50 rounded-t-lg overflow-hidden'>
      <div
        onClick={openCountryCodes}
        className='bg-white-12 h-auto px-2 grow text-white-100 flex items-center justify-center space-x-1'
      >
        <span>{selectedPhoneCode}</span>
        <div className='flex-none w-6 h-6 rotate-90'>
          <Image src={SVG.ChevronRight} alt='' width={24} height={24} />
        </div>
      </div>

      <TextField
        id='filled-basic'
        type='text'
        label='Phone Number'
        onChange={onChangePhoneNumber}
        variant='filled'
        value={phoneNumber}
        InputProps={{
          disableUnderline: true
        }}
        sx={{
          width: '100%',
          input: { color: 'rgba(255, 255, 255, 0.8)', background: 'transparent' },
          label: { color: 'rgba(255, 255, 255, 0.5)' }
        }}
      />
    </div>
  )
}

export default PhoneNumberField
