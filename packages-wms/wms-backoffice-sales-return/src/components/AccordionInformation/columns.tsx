import { MRT_ColumnDef } from 'material-react-table'
import { TypeListSoReturn } from 'src/types'
import dayjs from 'dayjs'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const columns = (
  setImageSrc: React.Dispatch<React.SetStateAction<string>>,
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>
): MRT_ColumnDef<TypeListSoReturn>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    id: 'photo',
    header: 'Evidence',
    Cell: ({ row }) => (
      <img
        src={row.original.documents?.[0].src}
        alt={`photo-${row.index + 1}`}
        style={{
          cursor: row.original.documents?.[0].src ? 'pointer' : 'default',
          width: 50,
          height: 50,
          objectFit: 'cover',
          objectPosition: 'center',
          borderRadius: row.original.documents?.[0].src ? 10 : undefined
        }}
        onClick={
          row.original.documents?.[0].src
            ? () => {
                setImageSrc(row.original.documents?.[0].src)
                setOpenModal(true)
              }
            : undefined
        }
      />
    )
  },
  {
    Cell: ({ cell, row }) => (row?.original.expiredDate ? dayjs(cell.getValue<string>()).format('DD MMM YYYY') : '-'),
    accessorKey: 'expiredDate',
    header: 'Expired Date'
  },
  {
    accessorKey: 'qty',
    header: 'Return'
  },
  {
    accessorKey: 'reason.name',
    header: 'Reason'
  }
]

export default columns
