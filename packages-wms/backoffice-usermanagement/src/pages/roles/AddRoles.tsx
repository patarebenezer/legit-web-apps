import { ReactNode, useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import {
  Card,
  Box,
  Button,
  Breadcrumbs,
  Link,
  Typography,
  Checkbox,
  CardContent,
  Grid,
  TextField,
  FormHelperText,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Tooltip,
  IconButton,
  Stack
} from '@mui/material'
import { get, cloneDeep, isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import MaterialReactTable, { MRT_ColumnDef } from 'material-react-table'
import { Refresh, ErrorOutlineOutlined } from '@mui/icons-material'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import { IPayloadMutateRole } from 'src/types'
import { useAddRole, useGetAllAccess, useCheckExistingRole } from 'src/hooks'

const COLUMN = (
  checkboxView: (_idx: number) => ReactNode,
  checkboxManage: (_idx: number) => ReactNode
): MRT_ColumnDef<any>[] => [
  { header: 'ACCESS', accessorKey: 'name', enableColumnFilter: false, enableSorting: false },
  {
    header: 'View',
    Cell: ({ row }) => checkboxView(row.index),
    size: 10
  },
  {
    header: 'Manage',
    Header: () => (
      <Stack direction='row' spacing={2}>
        <span>Manage</span>
        <Tooltip
          title='Access for Create, Modify, and Delete'
          arrow
          sx={{ fontSize: '16px', display: 'flex' }}
          placement='top-start'
        >
          <ErrorOutlineOutlined sx={{ alignSelf: 'center', cursor: 'pointer' }} />
        </Tooltip>
      </Stack>
    ),
    Cell: ({ row }) => checkboxManage(row.index),
    size: 10
  }
]

export default function AddAccess() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const [listAccess, setListAccess] = useState<any[]>([])
  const [roleName, setRoleName] = useState('')

  const { mutate, isLoading } = useAddRole()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setError,
    clearErrors
  } = useForm<IPayloadMutateRole>({
    defaultValues: {
      name: '',
      isActive: true,
      roleAccesses: []
    }
  })

  const QueryAllAccess = useGetAllAccess()
  const { data: isExistingResponse } = useCheckExistingRole(roleName)

  const toRolePage = () => router.push(`/roles`)

  const onSubmit = (val: IPayloadMutateRole) => {
    if (!listAccess.length) {
      return
    }

    mutate(
      {
        ...val,
        isActive: val.isActive === 'active',
        roleAccesses: listAccess
          .map((v: any) => ({ accessId: v.id, isView: v.isView, isManage: v.isManage }))
          .filter((v: any) => v.isView || v.isManage)
      },
      {
        onError() {
          console.log('ERROR')
        },
        onSuccess(data) {
          if (data) {
            toRolePage()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Add Role'
              })
            )
          }
        }
      }
    )
  }

  const checkboxView = (idx: number) => {
    return (
      <>
        <Checkbox
          value={listAccess[idx]?.isView ?? ''}
          onChange={(val: any) => {
            const cloned = cloneDeep(listAccess)
            cloned[idx].isView = val.target.checked
            setListAccess(cloned)
          }}
        />
      </>
    )
  }

  const checkboxManage = (idx: number) => {
    return (
      <>
        <Checkbox
          value={listAccess[idx]?.isManage ?? ''}
          onChange={(val: any) => {
            const cloned = cloneDeep(listAccess)
            cloned[idx].isManage = val.target.checked
            setListAccess(cloned)
          }}
        />
      </>
    )
  }

  useEffect(() => {
    if (QueryAllAccess.isSuccess && !isEmpty(QueryAllAccess.data?.data?.data)) {
      setListAccess(() => {
        return QueryAllAccess.data?.data?.data?.map((item: any) => ({
          ...item,
          isManage: false,
          isView: false
        }))
      })
    }
  }, [QueryAllAccess.isSuccess, QueryAllAccess.data?.data?.data])

  useEffect(() => {
    if (!isEmpty(isExistingResponse) && isExistingResponse?.data?.data?.isExisted) {
      setError('name', {
        message: 'User role name already taken, please use another name'
      })
    } else {
      clearErrors('name')
    }
  }, [isExistingResponse, setError])

  return (
    <>
      <Breadcrumbs separator='›' aria-label='breadcrumb'>
        <Link underline='hover' color='inherit' href='/en'>
          Home
        </Link>
        <Link underline='hover' color='inherit' href='/en'>
          User Management
        </Link>
        <Link underline='hover' color='inherit' href='/en/roles'>
          Role
        </Link>
        <Typography color='text.primary'>Add Role</Typography>
      </Breadcrumbs>
      <form>
        <Card sx={{ marginTop: 5 }}>
          <Box sx={{ pt: 5, px: 5, display: 'flex', justifyContent: 'space-between' }}>
            <span>Add New User Role</span>
            <Button
              size='medium'
              color='secondary'
              variant='outlined'
              onClick={() => {
                reset({
                  isActive: true,
                  name: '',
                  roleAccesses: []
                })
                toRolePage()
              }}
            >
              Cancel
            </Button>
          </Box>
          <CardContent>
            <Grid container spacing={5} sx={{ display: 'flex', alignItems: 'center' }}>
              <Grid item xs={8}>
                <TextField
                  size='small'
                  className='form-control'
                  label='User Roles'
                  fullWidth
                  id='outlined-search'
                  placeholder='Add User Roles'
                  {...register('name', {
                    required: 'This is required'
                  })}
                  color='error'
                  error={get(errors, 'name.message', '') !== ''}
                  onBlur={event => {
                    setRoleName(event.target.value)
                  }}
                />
                {errors.name && <FormHelperText sx={{ color: 'error.main' }}>{errors.name.message}</FormHelperText>}
              </Grid>
              <Grid item xs={4}>
                <Typography variant='body1'>Status</Typography>
                <FormControl fullWidth>
                  <RadioGroup
                    aria-labelledby='demo-controlled-radio-buttons-group'
                    name='controlled-radio-buttons-group'
                    row
                  >
                    <FormControlLabel
                      value={'active'}
                      control={
                        <Radio
                          size='small'
                          {...register('isActive', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='Active'
                    />
                    <FormControlLabel
                      value={'inactive'}
                      control={
                        <Radio
                          size='small'
                          {...register('isActive', {
                            required: 'This is required'
                          })}
                        />
                      }
                      label='Inactive'
                    />
                  </RadioGroup>
                  {errors?.isActive && (
                    <FormHelperText sx={{ color: 'error.main' }}>
                      <>{errors?.isActive?.message}</>
                    </FormHelperText>
                  )}
                </FormControl>
              </Grid>

              <Grid item xs={12}>
                <MaterialReactTable
                  columns={COLUMN(checkboxView, checkboxManage)}
                  data={listAccess}
                  enableRowNumbers
                  getRowId={row => row.id}
                  rowNumberMode='static'
                  initialState={{ showColumnFilters: false, density: 'compact' }}
                  enablePagination={false}
                  enableStickyHeader
                  enableSorting={false}
                  enableStickyFooter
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
                  muiToolbarAlertBannerProps={
                    QueryAllAccess.isError
                      ? {
                          color: 'error',
                          children: 'Error loading data'
                        }
                      : undefined
                  }
                  renderTopToolbarCustomActions={() => (
                    <Tooltip arrow title='Refresh Data'>
                      <IconButton onClick={() => QueryAllAccess.refetch()}>
                        <Refresh />
                      </IconButton>
                    </Tooltip>
                  )}
                  positionToolbarAlertBanner='bottom'
                  rowCount={QueryAllAccess.data?.data?.data?.length || 0}
                  state={{
                    isLoading: QueryAllAccess.isLoading,
                    showAlertBanner: QueryAllAccess.isError,
                    showProgressBars: QueryAllAccess.isRefetching
                  }}
                  muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
                  muiTableProps={{
                    sx: {
                      tableLayout: 'fixed'
                    }
                  }}
                />
              </Grid>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  width: '100%',
                  mt: '26px'
                }}
              >
                <Box
                  sx={{
                    pl: 5,
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 3
                  }}
                >
                  <Button
                    disabled={isLoading || isExistingResponse?.data?.data?.isExisted}
                    onClick={handleSubmit(val => onSubmit(val))}
                    size='medium'
                    variant='contained'
                  >
                    Submit
                  </Button>
                </Box>
              </Box>
            </Grid>
          </CardContent>
        </Card>
      </form>
    </>
  )
}
