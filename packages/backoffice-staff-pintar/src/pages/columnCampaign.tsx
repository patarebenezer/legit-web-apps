import { Box } from '@mui/material'
import { format } from 'date-fns'
import { MRT_ColumnDef } from 'material-react-table'
import { ListCampaignProps } from 'src/types'
import { Commons } from '@backoffice/utils'

const buttonActionStyle = (
  theme: any,
  customColor: 'MAIN' | 'SECONDARY',
  variant: 'FILLED' | 'OUTLINED',
  enable: 'ENABLED' | 'DISABLED'
) => {
  const themeColor = {
    MAIN: theme.palette.primary.main,
    SECONDARY: theme.palette.secondary.main
  }

  const backgroundColor = variant === 'FILLED' ? themeColor[customColor] : undefined
  const borderColor = variant === 'OUTLINED' ? themeColor[customColor] : undefined
  const border = variant === 'OUTLINED' ? 1 : 0
  const color = variant === 'OUTLINED' ? themeColor[customColor] : '#FFF'

  return {
    display: 'inline-flex',
    backgroundColor,
    borderColor,
    border,
    borderRadius: '16px',
    color,
    py: '4px',
    px: '16px',
    textAlign: 'center',
    cursor: enable === 'ENABLED' ? 'pointer' : 'default'
  }
}

const statusChipStyle = (status: string) => {
  let backgroundColor: string
  let color: string

  switch (status) {
    case 'ACTIVE':
      backgroundColor = '#eefbe5'
      color = '#72e128'
      break
    case 'INACTIVE':
      backgroundColor = '#ffeae9'
      color = '#ff4d49'
      break
    default:
      backgroundColor = '#f3eada'
      color = '#fdb528'
  }

  return {
    display: 'inline-flex',
    backgroundColor,
    borderRadius: '16px',
    color,
    py: '4px',
    px: '16px',
    textAlign: 'center',
    alignItems: 'center'
  }
}

const columnCampaign = (
  pagination: { pageIndex: number; pageSize: number },
  onClickView: (row: ListCampaignProps) => void,
  onClickShowBrand: (row: ListCampaignProps) => void,
  onClickShowOutlet: (row: ListCampaignProps) => void,
  onClickDuplicate: (row: ListCampaignProps) => void,
  canDuplicate: boolean
): MRT_ColumnDef<ListCampaignProps>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1 + pagination.pageIndex * pagination.pageSize,
    size: 5
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box
        onClick={() => onClickView(row.original)}
        sx={theme => buttonActionStyle(theme, 'MAIN', 'FILLED', 'ENABLED')}
      >
        View
      </Box>
    ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  },
  {
    header: 'Status',
    Cell: ({ row }) => <Box sx={statusChipStyle(row.original.status)}>{row.original.status}</Box>,
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  },
  {
    header: 'Campaign Name',
    accessorKey: 'campaignName'
  },
  {
    header: 'Program',
    accessorKey: 'campaignProgram',
    Cell: ({ row }) => {
      if (row.original.campaignProgram === 'NO_PROGRAM') {
        return '-'
      }
      return Commons.toUpperCaseSentence(row.original.campaignProgram)
    }
  },
  {
    header: 'Brand',
    Cell: ({ row }) => (
      <Box
        onClick={() => onClickShowBrand(row.original)}
        sx={theme => buttonActionStyle(theme, 'MAIN', 'OUTLINED', 'ENABLED')}
      >
        See All Brands
      </Box>
    ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  },
  {
    header: 'Outlet',
    Cell: ({ row }) => (
      <Box
        onClick={() => onClickShowOutlet(row.original)}
        sx={theme => buttonActionStyle(theme, 'MAIN', 'OUTLINED', 'ENABLED')}
      >
        See All Outlet
      </Box>
    ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  },
  {
    header: 'Start Date',
    Cell: ({ row }) => format(new Date(row.original.startDate), 'dd MMM yyyy')
  },
  {
    header: 'End Date',
    Cell: ({ row }) => format(new Date(row.original.endDate), 'dd MMM yyyy')
  },
  {
    header: 'Duplicate',
    Cell: ({ row }) => (
      <Box
        onClick={() => canDuplicate && onClickDuplicate(row.original)}
        sx={theme =>
          buttonActionStyle(
            theme,
            canDuplicate ? 'MAIN' : 'SECONDARY',
            'OUTLINED',
            canDuplicate ? 'ENABLED' : 'DISABLED'
          )
        }
      >
        Duplicate
      </Box>
    ),
    muiTableHeadCellProps: { align: 'center' },
    muiTableBodyCellProps: { align: 'center' }
  }
]

export default columnCampaign
