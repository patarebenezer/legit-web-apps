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
  IconButton
} from '@mui/material'
import { get, cloneDeep, isEmpty } from 'lodash'
import { useRouter } from 'next/router'
import MaterialReactTable, { MRT_ColumnDef } from 'material-react-table'
import { Refresh } from '@mui/icons-material'
import { useAppDispatch } from 'wms-backoffice/src/hooks/useStore'
import { IPayloadMutateRole } from 'src/types'
import { useUpdateRole, useGetAllAccess, useGetDetailRole, useCheckExistingRole } from 'src/hooks'
import * as Utils from '@backoffice/utils'

const style = {
  '& .MuiInputBase-input.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2'
  },
  '& .MuiFormLabel-root.Mui-disabled': {
    color: '#9A9CB2'
  },
  '.css-1ba5g7k-MuiButtonBase-root-MuiChip-root.Mui-disabled': {
    opacity: '0.70'
  },
  '&, &.Mui-checked': {
    color: '#9A9CB2'
  },
  '.css-1yrgrg7-MuiFormControlLabel-root .MuiFormControlLabel-label.Mui-disabled': {
    WebkitTextFillColor: '#9A9CB2',
    color: '#9A9CB2'
  }
}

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
    Cell: ({ row }) => checkboxManage(row.index),
    size: 10
  }
]

type IProps = {
  id: string
}
export default function Update(props: IProps) {
  const router = useRouter()
  const [listAccess, setListAccess] = useState<any[]>([])
  const [status, setStatus] = useState('inactive')
  const [roleName, setRoleName] = useState('')
  const dispatch = useAppDispatch()
  const { mutate, isLoading } = useUpdateRole()
  const { data, isSuccess, refetch } = useGetDetailRole(props.id)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    setValue,
    clearErrors,
    setError
  } = useForm<IPayloadMutateRole>({
    defaultValues: {
      name: '',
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
        id: props.id,
        ...val,
        isActive: status === 'active',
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
            refetch()
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'success',
                msg: 'Success Update Role'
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
          checked={listAccess[idx]?.isView ?? ''}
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
          checked={listAccess[idx]?.isManage ?? ''}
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
    if (
      QueryAllAccess.isSuccess &&
      !isEmpty(QueryAllAccess.data?.data?.data) &&
      isSuccess &&
      !isEmpty(data?.data?.data)
    ) {
      const currentAccess = new Map()
      data?.data?.data?.roleAccesses.forEach((v: any) => {
        currentAccess.set(v.accessId, { isManage: v.isManage, isView: v.isView })
      })

      const { name, isActive } = data?.data?.data || {}
      setValue('name', name)
      setStatus(isActive ? 'active' : 'inactive')

      setListAccess(() => {
        return QueryAllAccess.data?.data?.data?.map((item: any) => ({
          ...item,
          isManage: currentAccess.has(item.id) ? currentAccess.get(item.id).isManage : false,
          isView: currentAccess.has(item.id) ? currentAccess.get(item.id).isView : false
        }))
      })
    }
  }, [QueryAllAccess.isSuccess, QueryAllAccess.data?.data?.data, isSuccess, data?.data?.data, setValue])

  useEffect(() => {
    if (
      !isEmpty(isExistingResponse) &&
      isExistingResponse?.data?.data?.isExisted &&
      data?.data?.data?.name !== roleName
    ) {
      setError('name', { message: 'User role name already taken, please use another name' })
    } else {
      clearErrors('name')
    }
  }, [isExistingResponse, setError, data?.data?.data?.name, clearErrors, roleName])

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
        <Typography color='text.primary'>Edit Role</Typography>
      </Breadcrumbs>
      <form>
        <Card sx={{ marginTop: 5 }}>
          <Box sx={{ pt: 5, px: 5, display: 'flex', justifyContent: 'space-between' }}>
            <span>Edit User Role</span>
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
                  sx={style}
                  InputLabelProps={{
                    shrink: true
                  }}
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
                    value={status}
                    onChange={evt => {
                      setStatus(evt.target.value)
                    }}
                    defaultValue={data?.data?.data?.isActive}
                  >
                    <FormControlLabel
                      value='active'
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
                      value='inactive'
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
                    disabled={
                      isLoading || (isExistingResponse?.data?.data?.isExisted && data?.data?.data?.name !== roleName)
                    }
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
