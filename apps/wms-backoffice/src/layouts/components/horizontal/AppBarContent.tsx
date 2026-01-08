// ** MUI Imports
import Box from '@mui/material/Box'

// ** Type Import
import { Settings } from '@core/context/settingsContext'

// ** Components
import UserDropdown from '@layouts/components/UserDropdown'

interface Props {
  settings: Settings
  saveSettings: (_values: Settings) => void
}
const AppBarContent = (props: Props) => {
  // ** Props
  const { settings } = props

  return (
    <Box sx={{ display: 'flex', alignItems: 'center' }}>
      {/* <ModeToggler settings={settings} saveSettings={saveSettings} /> */}
      <UserDropdown settings={settings} />
    </Box>
  )
}

export default AppBarContent
