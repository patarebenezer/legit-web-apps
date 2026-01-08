import Chip from '@mui/material/Chip'
import { formatSentence } from '.'

const renderStatus = (status: string) => {
  switch (formatSentence(status)) {
    case 'New':
      return <Chip size='small' label='New' color='info' />
    case 'Draft':
      return <Chip size='small' label='Draft' color='primary' />
    case 'Withdraw':
      return <Chip size='small' label='Withdraw' color='error' />
    case 'Authorized':
      return <Chip size='small' label='Authorized' color='success' />
    case 'In Progress':
      return <Chip size='small' label='In Progress' color='primary' />
    default:
      return <Chip size='small' label={formatSentence(status)} color='secondary' />
  }
}

export default renderStatus
