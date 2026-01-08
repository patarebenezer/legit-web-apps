/* React Imports */
import React, { useEffect, useState } from 'react'

/* MUI Imports */
import {
  Grid,
  TextField,
  Card,
  CardHeader,
  CardContent,
  Typography,
  Stack,
  Breadcrumbs,
  Paper,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Checkbox,
  styled,
  tableCellClasses
} from '@mui/material'

/* Icon Imports */
import { NavigateNext } from '@mui/icons-material'

/* Third Party Imports */
import Link from 'next/link'
import { useRouter } from 'next/router'
import { LoadingButton } from '@mui/lab'
import { useGetDetailUserRole, useGetListAccess } from 'src/hooks'

/* Type Imports */
import type { IListAccess } from 'src/types'

type IProps = {
  userRoleId: string
}

type FormattedDetailRole = {
  id: string
  name: string
  isActive: boolean
  roleAccesses: Array<IListAccess & { isView: boolean; isManage: boolean }>
  createdAt: string
  createdBy: string | null
  updatedAt: string | null
  updatedBy: string | null
}

const breadcrumbs = [
  <Link key='1' href='/' color='error' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' href='/wms/role-grip' passHref>
    <Typography sx={{ cursor: 'pointer' }}>Master</Typography>
  </Link>,
  <Link key='3' href='/wms/role-grip' passHref>
    <Typography sx={{ cursor: 'pointer' }}>GRIP User Role</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Detail GRIP User Role
  </Typography>
]

const StyledTableCell = styled(TableCell)(() => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: '#F5F5F7'
  }
}))

const DetailUserRole: React.FC<IProps> = props => {
  const { userRoleId } = props

  /* Hooks */
  const router = useRouter()

  /* States */
  const [isNavigatingBack, setIsNavigatingBack] = useState(false)
  const [formattedDetailRole, setFormattedDetailRole] = useState<FormattedDetailRole | null>(null)

  /* Queries */
  const { data: dataDetailUserRole } = useGetDetailUserRole({
    userRoleId: userRoleId
  })
  const { data: accessList } = useGetListAccess()

  /* Effects */
  useEffect(() => {
    if (dataDetailUserRole && accessList) {
      const formattedDetailRoleAccesses =
        accessList.data.map(access => {
          const roleAccessFromDetail = dataDetailUserRole.data.roleAccesses?.find(
            roleAccess => roleAccess.accessId === access.id
          )
          console.log('roleAccessFromDetail', roleAccessFromDetail)
          if (!roleAccessFromDetail) return { ...access, isView: false, isManage: false }
          return {
            ...access,
            isView: roleAccessFromDetail.isView,
            isManage: roleAccessFromDetail.isManage
          }
        }) || []
      setFormattedDetailRole({ ...dataDetailUserRole.data, roleAccesses: formattedDetailRoleAccesses })
    }
  }, [accessList, dataDetailUserRole])

  return (
    <>
      <Stack spacing={5}>
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Card sx={{ mt: 5 }}>
          <CardHeader
            title='Edit User Role'
            action={
              <LoadingButton
                loading={isNavigatingBack}
                onClick={() => {
                  setIsNavigatingBack(true)
                  router.back()
                }}
              >
                Back
              </LoadingButton>
            }
          />
          <CardContent>
            <Grid container spacing={5} sx={{ mb: 5 }}>
              <Grid item xs={12} md={6}>
                <TextField value={formattedDetailRole?.name || '-'} fullWidth disabled />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  value={formattedDetailRole ? (formattedDetailRole.isActive ? 'Active' : 'Inactive') : '-'}
                  fullWidth
                  disabled
                />
              </Grid>
            </Grid>
            <Typography variant='body2' sx={{ mb: 5 }}>
              Module Access
            </Typography>
            <TableContainer component={Paper}>
              <Table size='small'>
                <TableHead>
                  <TableRow>
                    <StyledTableCell align='center' width={60}>
                      No
                    </StyledTableCell>
                    <StyledTableCell>Features</StyledTableCell>
                    <StyledTableCell align='center'>View</StyledTableCell>
                    <StyledTableCell align='center'>Manage</StyledTableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {formattedDetailRole?.roleAccesses.map((roleAccess, index) => (
                    <TableRow key={index}>
                      <TableCell align='center'>{index + 1}</TableCell>
                      <TableCell>{roleAccess.name}</TableCell>
                      <TableCell align='center'>
                        <Checkbox checked={roleAccess.isView} disabled />
                      </TableCell>
                      <TableCell align='center'>
                        <Checkbox checked={roleAccess.isManage} disabled />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Stack>
    </>
  )
}

export default DetailUserRole
