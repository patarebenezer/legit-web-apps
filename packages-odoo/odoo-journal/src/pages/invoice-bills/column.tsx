import { MRT_ColumnDef } from 'material-react-table'
import { IListColumnJournalHeader, IListParamsHeaderJournal, dataResponseJournal } from 'src/types'
import { Typography } from '@mui/material'
import moment from 'moment'
import { ColumnFilterDate, ColumnFilterString, ColumnFilterDropdown, ColumnFilterNumber } from 'src/components'

const columns = (
  searchJournal: IListParamsHeaderJournal,
  handleClickError: (_error: string) => void,
  Ddl: dataResponseJournal[]
): MRT_ColumnDef<IListColumnJournalHeader>[] => [
  {
    accessorKey: 'id',
    header: 'ID',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    enableHiding: false
  },
  {
    accessorKey: 'id_odoo',
    header: 'Id Odoo',
    Cell: ({ cell }) => (cell.getValue<number>() ? cell.getValue<number>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterNumber column={column} placeholder='Filter by Id Odoo' value={searchJournal?.idOdoo} />
    )
  },
  {
    accessorKey: 'source',
    header: 'Source',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Souce' value={searchJournal?.source} />
    )
  },
  {
    accessorKey: 'sites_code',
    header: 'Site Code',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterDropdown
        options={['KNL', 'PIS', 'SKB', 'IGS', 'CKS']}
        column={column}
        placeholder='Filter by Site Code'
        value={searchJournal?.sitesCode}
      />
    )
  },
  {
    accessorKey: 'name_trx',
    header: 'Journal',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterDropdown
        column={column}
        value={searchJournal?.nameTrx}
        options={Ddl.map((value: any) => value.name)}
        placeholder='Search by Journal'
      />
    )
  },
  {
    accessorKey: 'date_trx',
    header: 'Date Posted',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDate
        column={column}
        columnId={column.id}
        value={[searchJournal?.dateTrxFrom, searchJournal?.dateTrxTo]}
      />
    )
  },

  {
    accessorKey: 'number',
    header: 'Ref',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Ref' value={searchJournal?.number} />
    )
  },
  {
    accessorKey: 'created_at',
    header: 'Created At',
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY') : <span>-</span>,
    Filter: ({ column }) => (
      <ColumnFilterDate
        column={column}
        columnId={column.id}
        value={[searchJournal?.createdAtFrom, searchJournal?.createdAtTo]}
      />
    )
  },
  {
    accessorKey: 'created_by',
    header: 'Created by',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    Filter: ({ column }) => (
      <ColumnFilterString column={column} placeholder='Filter by Created By' value={searchJournal?.createdBy} />
    )
  },
  {
    accessorKey: 'error_message',
    header: 'Error Message',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableHiding: false
  },
  {
    accessorKey: 'is_send',
    header: 'Sent Status',
    Cell: ({ cell, row }) => (
      <Typography
        onClick={() =>
          cell.getValue<boolean>() === false && row.original.error_message !== ''
            ? handleClickError(row.original.error_message)
            : ''
        }
        variant='body2'
        fontWeight={600}
        sx={{
          color:
            cell.getValue<boolean>() === true
              ? '#5cb85c'
              : cell.getValue<boolean>() === false && row.original.error_message === ''
              ? '#ffcc00'
              : 'red',
          cursor: row.original.error_message !== '' ? 'pointer' : 'default'
        }}
      >
        {cell.getValue<boolean>() === true
          ? 'Sent'
          : cell.getValue<boolean>() === false && row.original.error_message === ''
          ? 'Waiting'
          : 'Not Sent'}
      </Typography>
    ),
    Filter: ({ column }) => (
      <ColumnFilterDropdown
        column={column}
        value={searchJournal?.isSend}
        options={['Sent', 'Waiting', 'Not Sent']}
        placeholder='Search by Sent Status'
      />
    )
  }
]

export default columns
