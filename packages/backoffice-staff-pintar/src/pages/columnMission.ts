import { MRT_ColumnDef } from 'material-react-table'
import { MissionProps } from 'src/types'

const columnMission = (): MRT_ColumnDef<MissionProps>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 5
  },
  {
    header: 'Mission ID',
    accessorKey: 'id'
  },
  {
    header: 'Mission Name',
    accessorKey: 'missionName'
  },
  {
    header: 'Start Date',
    accessorKey: 'validFrom'
  },
  {
    header: 'End Date',
    accessorKey: 'validTo'
  }
]

export default columnMission
