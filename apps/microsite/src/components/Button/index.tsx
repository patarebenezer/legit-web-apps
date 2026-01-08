import React from 'react'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import classNames from 'classnames'

interface IProps {
  children: React.ReactNode
  disabled: boolean | false
  onPress: () => void
  href?: string
}
export function ButtonX(props: IProps) {
  const { children, disabled, onPress } = props
  return (
    <Stack spacing={1} direction='row' className='flex flex-col items-center max-w-xl mx-auto'>
      <Button
        variant='contained'
        onClick={disabled ? () => null : onPress}
        style={{
          backgroundColor: disabled ? '#D9D9D9' : 'rgba(117, 174, 169, 1)',
          height: 43,
          borderRadius: '12px'
        }}
        className={classNames('w-full rounded-xl', {
          '#D9D9D9 cursor-not-allowed': disabled,
          'bg-green-soft hover:bg-green-900 cursor-pointer': !disabled
        })}
      >
        {children}
      </Button>
    </Stack>
  )
}

export default ButtonX
