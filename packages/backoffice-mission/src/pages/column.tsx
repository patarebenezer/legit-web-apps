import { MRT_ColumnDef } from 'material-react-table'
import { IListMission } from '../types'
import { Box } from '@mui/material'
import moment from 'moment'

const actionStyle = (theme: any) => {
  return {
    backgroundColor: theme.palette.primary.main,
    borderRadius: '16px',
    color: '#fff',
    maxWidth: '12ch',
    p: '0.25rem',
    textAlign: 'center',
    alignItems: 'center',
    cursor: 'pointer'
  }
}

const columns = (
  onClickCoinDetail: (_row: IListMission) => void,
  onClickDuplicate: (_row: IListMission) => void
): MRT_ColumnDef<IListMission>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box
        sx={theme => actionStyle(theme)}
        onClick={() => {
          onClickCoinDetail(row.original)
        }}
      >
        View Details
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    enableSorting: false,
    Cell: ({ cell }) => (
      <Box
        sx={{
          backgroundColor:
            cell.getValue<string>() === 'ACTIVE'
              ? '#eefbe5'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#ffeae9'
              : '#f3eada',
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'ACTIVE'
              ? '#72e128'
              : cell.getValue<string>() === 'INACTIVE'
              ? '#ff4d49'
              : '#fdb528',
          maxWidth: '9ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        }}
      >
        {cell.getValue<string>() === 'ACTIVE' ? (
          <span>Active</span>
        ) : cell.getValue<string>() === 'INACTIVE' ? (
          <span>InActive</span>
        ) : cell.getValue<string>() === 'DRAFT' ? (
          <span>Draft</span>
        ) : (
          <span>-</span>
        )}
      </Box>
    ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Active', value: 'ACTIVE' },
      { text: 'InActive', value: 'INACTIVE' },
      { text: 'Draft', value: 'DRAFT' }
    ]
  },
  {
    accessorKey: 'id',
    header: 'Mission Id',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'missionName',
    header: 'Mission Name',
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'missionType',
    header: 'Mission Type',
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === 'SEASONAL_MISSION' ? (
        <span>Seasonal Mission</span>
      ) : cell.getValue<string>() === 'DAILY_MISSION' ? (
        <span>Daily Mission</span>
      ) : (
        <span>-</span>
      ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Seasonal Mission', value: 'SEASONAL_MISSION' },
      { text: 'Daily Mission', value: 'DAILY_MISSION' }
    ]
  },
  {
    accessorKey: 'activation',
    header: 'Activation',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'missionStructure',
    header: 'Mission Structure',
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === 'SEQUENCE_MISSION' ? (
        <span>Sequence Mission</span>
      ) : cell.getValue<string>() === 'ANY_STEP_MISSION' ? (
        <span>Any Step Mission</span>
      ) : (
        <span>-</span>
      ),
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: [
      { text: 'Sequence Mission', value: 'SEQUENCE_MISSION' },
      { text: 'Any Step Mission', value: 'ANY_STEP_MISSION' }
    ]
  },
  {
    accessorKey: 'validFrom',
    header: 'Valid From',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'validTo',
    header: 'Valid To',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY HH:mm') : <span>-</span>
  },
  {
    accessorKey: 'expiredMission',
    header: 'Expired Mission',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? <span>{cell.getValue<string>()} Days</span> : <span>-</span>)
  },
  {
    accessorKey: 'customerGroups',
    header: 'Customer Groups',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === '' ? 'All' : cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>
  },
  {
    accessorKey: 'customerTiers',
    header: 'Customer Tier',
    enableColumnFilter: false,
    enableSorting: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() === '' ? 'All' : cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>
  },
  {
    accessorKey: 'duplicate',
    header: 'Duplicate',
    Cell: ({ row }) => (
      <Box
        sx={theme => actionStyle(theme)}
        onClick={() => {
          onClickDuplicate(row.original)
        }}
      >
        Duplicate
      </Box>
    ),
    enableColumnFilter: false,
    enableSorting: false
  }
]

export default columns
