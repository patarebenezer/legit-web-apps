import React, { useEffect, useMemo, useState } from 'react'
import { Box, Dialog, DialogActions, DialogContent, DialogTitle, Typography, Button } from '@mui/material'
import MaterialReactTable, { MRT_ColumnDef } from 'material-react-table'

interface IProps {
  openModal: boolean
  toggle?: () => void
  dataBrands: string[]
}

export function ModalMultipleBrand(props: IProps) {
  const { openModal, toggle, dataBrands } = props
  const [newData, setNewData] = useState<{ brandName: string }[]>([])

  useEffect(() => {
    let brand = []
    for (const key in dataBrands) {
      brand.push({ brandName: dataBrands[key]?.brandName })
    }
    setNewData(brand)
  }, [dataBrands])

  const columns = useMemo<MRT_ColumnDef<{ brandName: string }>[]>(
    () => [
      {
        header: 'NO.',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        Cell: ({ row }) => <span>{row.index + 1}</span>,
        size: 10
      },
      {
        accessorKey: 'brandName',
        header: 'BrandName',
        enableSorting: false,
        enableColumnFilter: false,
        enableHiding: false,
        Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
        size: 300
      }
    ],
    []
  )

  const renderMain = useMemo(() => {
    return (
      <>
        <Dialog open={openModal} onClose={toggle} aria-labelledby='alert-dialog-slide-title' fullWidth>
          <DialogTitle sx={{ mx: 'auto', textAlign: 'center' }}>
            <Typography variant='h4' component='span' sx={{ mb: 2 }}>
              Brand List Name
            </Typography>
          </DialogTitle>
          <DialogContent>
            <MaterialReactTable
              columns={columns}
              data={newData}
              renderTopToolbar={false}
              enableTopToolbar={false}
              enableStickyHeader
              enableStickyFooter
              initialState={{ pagination: { pageSize: 5, pageIndex: 0 } }}
              muiTableBodyRowProps={() => ({
                sx: {
                  backgroundColor: '#FFFFFF'
                }
              })}
              muiTableHeadRowProps={() => ({
                sx: {
                  backgroundColor: '#F5F5F7'
                }
              })}
            />
          </DialogContent>
          <DialogActions sx={{ display: 'flex', justifyContent: 'end' }}>
            <Box>
              <Button size='large' color='primary' variant='contained' onClick={toggle}>
                Cancel
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      </>
    )
  }, [openModal, toggle, columns, newData])

  return renderMain
}

export default ModalMultipleBrand
