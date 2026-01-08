import * as MUI from '@mui/material'

interface IProps {
  children: React.ReactNode
  onClick: () => void
}

const Component: React.FC<IProps> = props => {
  return (
    <MUI.Button sx={{ width: '100%', backgroundColor: 'transparent', padding: 0 }} onClick={props.onClick}>
      {props.children}
    </MUI.Button>
  )
}

export default Component
