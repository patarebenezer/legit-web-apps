import { MRT_ColumnDef, MRT_Row } from 'material-react-table'
import Autocomplete from '@mui/material/Autocomplete'
import { IPropsLocation } from '../types'
import { TextField, Box, Checkbox, Tooltip, IconButton } from '@mui/material'
import { DeleteOutlineOutlined } from '@mui/icons-material'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columnLocation = (
  locationTypeOptions: { label: string; value: string }[],
  handleDeleteRow: (_row: MRT_Row<IPropsLocation>) => void,
  onChangeLocationType: (_values: string | undefined, _row: MRT_Row<IPropsLocation>) => void,
  onChangeLocationName: (_values: string, _row: MRT_Row<IPropsLocation>) => void,
  onChangeIsAllowMinus: (_values: boolean, _row: MRT_Row<IPropsLocation>) => void
): MRT_ColumnDef<IPropsLocation>[] => [
  {
    header: 'NO.',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Action',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ row }) => (
      <Tooltip title='Delete Outlet'>
        <IconButton
          size='large'
          onClick={() => {
            handleDeleteRow(row)
          }}
        >
          <DeleteOutlineOutlined />
        </IconButton>
      </Tooltip>
    ),
    size: 10
  },
  {
    accessorKey: 'outletLocationType',
    header: 'Location Type',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell, row }) => (
      <Autocomplete
        options={locationTypeOptions}
        fullWidth
        onChange={(_, values) => onChangeLocationType(values?.value, row)}
        defaultValue={
          locationTypeOptions &&
          locationTypeOptions[locationTypeOptions.findIndex((x: any) => x.value === cell.getValue<string>())]
        }
        renderInput={params => (
          <TextField
            {...params}
            placeholder='Choose Location Type'
            label='Location Type'
            size='small'
            color='error'
            fullWidth
          />
        )}
      />
    ),
    size: 300
  },
  {
    accessorKey: 'locationName',
    header: 'Location Name',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell, row }) => (
      <TextField
        size='small'
        className='form-control'
        onChange={e => onChangeLocationName(e.target.value, row)}
        defaultValue={cell.getValue<string>()}
        label='Location Name'
        placeholder='Enter Location Name'
        color='error'
        fullWidth
      />
    ),
    size: 300
  },
  {
    accessorKey: 'allowMinusStock',
    header: 'Allow Minus Stock',
    enableSorting: false,
    enableColumnFilter: false,
    enableHiding: false,
    Cell: ({ cell, row }) => (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          border: '1px solid',
          borderRadius: 1,
          borderColor: '#d8d8dd',
          width: '100%'
        }}
      >
        <Checkbox
          defaultChecked={cell.getValue<boolean>()}
          onChange={e => onChangeIsAllowMinus(e.target.checked, row)}
        />
      </Box>
    )
  }
]

export default columnLocation
