import { DeleteOutline } from '@mui/icons-material'
import { IconButton } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import React from 'react'
import { IQuestionnaireAnswerType } from 'src/types'

const rangeFlagColumn = (
  renderColorFlag: (idx: number) => React.ReactNode,
  renderMin: (idx: number) => React.ReactNode,
  renderMax: (idx: number) => React.ReactNode,
  removeRow: (idx: number) => void,
  disabled: boolean
): MRT_ColumnDef<IQuestionnaireAnswerType>[] => [
  {
    header: 'Flag',
    Cell: ({ row }) => renderColorFlag(row.index)
  },
  {
    header: 'Min',
    Cell: ({ row }) => renderMin(row.index)
  },
  {
    header: 'Max',
    Cell: ({ row }) => renderMax(row.index)
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <IconButton disabled={disabled} onClick={() => removeRow(row.index)}>
        <DeleteOutline />
      </IconButton>
    ),
    size: 10
  }
]

export default rangeFlagColumn
