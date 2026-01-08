import React, { useMemo, SyntheticEvent, useState } from 'react'
import { CoreAddProgramCoinsManagementPage } from '@backoffice/coinsmanagement'
import Tab from '@mui/material/Tab'
import TabList from '@mui/lab/TabList'
import TabPanel from '@mui/lab/TabPanel'
import TabContext from '@mui/lab/TabContext'
import Typography from '@mui/material/Typography'
import { Database } from 'mdi-material-ui'

const MainAdd = () => {
  const [value, setValue] = useState<string>('1')

  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValue(newValue)
  }
  const RenderTopContent = useMemo(() => {
    return (
      <>
        <TabContext value={value}>
          <TabList variant='scrollable' onChange={handleChange} aria-label='forced scroll tabs example'>
            <Tab value='1' label='Program' icon={<Database />} iconPosition='start' />
          </TabList>
          <TabPanel value='1'>
            <Typography>
              <CoreAddProgramCoinsManagementPage />
            </Typography>
          </TabPanel>
        </TabContext>
      </>
    )
  }, [value])

  const RenderMain = useMemo(() => {
    return <>{RenderTopContent}</>
  }, [RenderTopContent])
  return RenderMain
}

export default MainAdd
