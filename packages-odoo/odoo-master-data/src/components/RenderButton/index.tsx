import { useMemo } from 'react'
import { LoadingButton } from '@mui/lab'
import { Sync } from '@mui/icons-material'
import { Button } from '@mui/material'

interface IProps {
  isSync: boolean
  syncDataTable: () => void
}

export function RenderButton(props: IProps) {
  const { isSync, syncDataTable } = props
  const renderMain = useMemo(() => {
    return isSync ? (
      <LoadingButton loading loadingPosition='start' startIcon={<Sync />} variant='contained'>
        Sync Now
      </LoadingButton>
    ) : (
      <Button
        startIcon={<Sync />}
        sx={{ mr: 2, backgroundColor: '#b95b8c', color: '#fff', ':hover': { backgroundColor: '#a02866' } }}
        color='inherit'
        variant='contained'
        onClick={syncDataTable}
      >
        Sync Now
      </Button>
    )
  }, [isSync, syncDataTable])

  return renderMain
}

export default RenderButton
