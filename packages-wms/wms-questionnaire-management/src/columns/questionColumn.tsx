import { ControlPointDuplicate, DeleteOutlined, EditOutlined } from '@mui/icons-material'
import { Box, IconButton } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { listQuestionType } from 'src/constants'
import { IQuestionnaireQuestionType } from 'src/types'

const questionColumn = (
  onClickEdit: (val: IQuestionnaireQuestionType, idx: number) => void,
  onDuplicateQuestion: (idxSection: number, idxQuestion: number) => void,
  onRemoveQuestion: (idxSection: number, idxQuestion: number) => void,
  idxSection: number
): MRT_ColumnDef<IQuestionnaireQuestionType>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Question',
    accessorKey: 'title'
  },
  {
    header: 'Type',
    Cell: ({ row }) => listQuestionType.find(e => e.id === row.original.type)?.name ?? '-'
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box>
        <IconButton onClick={() => onClickEdit(row.original, row.index)}>
          <EditOutlined />
        </IconButton>
        <IconButton onClick={() => onDuplicateQuestion(idxSection, row.index)}>
          <ControlPointDuplicate />
        </IconButton>
        <IconButton onClick={() => onRemoveQuestion(idxSection, row.index)}>
          <DeleteOutlined />
        </IconButton>
      </Box>
    )
  }
]

export default questionColumn
