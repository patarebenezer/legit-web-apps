import React, { useMemo, useState } from 'react'
import { Button, Box } from '@mui/material'
import { CoreAddOutletPage } from '@backoffice/outlet'

const MainDetail = () => {
  const [tabHeader, setTabHeader] = useState(0)

  const RenderTopContent = useMemo(() => {
    return (
      <>
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Button
            variant={tabHeader === 1 || tabHeader === 2 ? 'outlined' : 'contained'}
            color='primary'
            onClick={() => {
              setTabHeader(0)
            }}
          >
            General Info
          </Button>
          <Button variant={tabHeader === 0 || tabHeader === 2 ? 'outlined' : 'contained'} color='primary'>
            Bussiness Hour
          </Button>
          <Button color='primary' variant={tabHeader === 1 || tabHeader === 0 ? 'outlined' : 'contained'}>
            Product
          </Button>
        </Box>
      </>
    )
  }, [tabHeader])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderTopContent}
        {tabHeader === 0 && <CoreAddOutletPage />}
      </>
    )
  }, [RenderTopContent, tabHeader])
  return RenderMain
}

export default MainDetail
