import { ControlPointDuplicate, DeleteOutlined } from '@mui/icons-material'
import { Box, IconButton } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import React from 'react'
import { IQuestionnaireSectionType } from 'src/types'

const sectionColumn = (
  renderSectionName: (idx: number) => React.ReactNode,
  onDuplictaSection: (idx: number) => void,
  onRemoveSection: (idx: number) => void
): MRT_ColumnDef<IQuestionnaireSectionType>[] => [
  {
    header: 'No',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Section Name',
    Cell: ({ row }) => renderSectionName(row.index),
    muiTableHeadCellProps: { sx: theme => ({ [theme.breakpoints.up('md')]: { width: 1000 } }) },
    muiTableBodyCellProps: { sx: theme => ({ [theme.breakpoints.up('md')]: { width: 1000 } }) }
  },
  {
    header: 'Action',
    Cell: ({ row }) => (
      <Box>
        <IconButton onClick={() => onDuplictaSection(row.index)}>
          <ControlPointDuplicate />
        </IconButton>
        <IconButton onClick={() => onRemoveSection(row.index)}>
          <DeleteOutlined />
        </IconButton>
      </Box>
    )
  }
]

export default sectionColumn
