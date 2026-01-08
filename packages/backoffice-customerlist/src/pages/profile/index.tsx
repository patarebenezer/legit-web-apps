import React, { useMemo, useCallback, useEffect } from 'react'
import { useGetDetailCustomerList, useGetListTier, useUpdateCustomerList } from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import { useState, useContext } from 'react'
import { IPropsUpdateCustomerList } from 'src/types'
import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid'
import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import CardContent from '@mui/material/CardContent'
import Card from '@mui/material/Card'
import Button from '@mui/material/Button'
import ModalUpdateMember from 'src/components/ModalUpdateMember'
import { isEmpty } from 'lodash'
import * as Utils from '@backoffice/utils'
import moment from 'moment'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'
import { useRouter } from 'next/router'

type IProps = {
  id: string
}

const ImgStyled = styled('img')(({ theme }) => ({
  width: 120,
  height: 120,
  marginRight: theme.spacing(5),
  borderRadius: theme.shape.borderRadius
}))

export function ProfileCustomerList(props: IProps) {
  const { id } = props
  const router = useRouter()
  const mutation = useUpdateCustomerList({ id: id })
  const [fetchingEdit, setFetchingEdit] = useState<boolean>(false)
  const dispatch = useAppDispatch()
  const { data: dataDetailCustomerList, refetch: refetchDetail } = useGetDetailCustomerList({
    id: id
  })
  const { data: dataTier } = useGetListTier()
  const [openModalUpdate, setOpenModalUpdate] = useState<boolean>(false)
  const toggleModalUpdate = useCallback(() => {
    setOpenModalUpdate(!openModalUpdate)
  }, [openModalUpdate])
  const [imgSrc, setImgSrc] = useState<string>('/images/avatars/1.png')
  const ability = useContext(AbilityContext)

  const onSubmit = useCallback(
    (val: IPropsUpdateCustomerList) => {
      const vartier = dataTier?.data?.find((x: any) => x?.tierName === val.tierId)
      var mobPhone = val?.mobilePhoneNumber?.replace(/^0+/, '')

      try {
        mutation.mutate(
          {
            name: val.name,
            mobilePhoneNumber: mobPhone ?? null,
            email: val.email === '' ? null : val.email,
            emailFacebook: val.emailFacebook === '' ? null : val.emailFacebook,
            dob: val.dob === '' ? null : val.dob,
            gender: val.gender === '' ? null : val.gender,
            isBlocked: val.isBlocked,
            reason: val.reason === '' ? null : val.reason,
            tierId: vartier.id,
            isSuspend: val.isSuspend
          },
          {
            onSuccess(data) {
              if (data) {
                toggleModalUpdate()
                setTimeout(() => {
                  refetchDetail()
                }, 1000)
                //set notif success and middleware listen this event
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Success Update Member'
                  })
                )
              }
            },
            onError(err) {
              console.log('err>>response>>submit', err)
            }
          }
        )
      } catch (error) {
        console.log('err>>response>>submit', error)
      }
    },
    [dispatch, mutation, toggleModalUpdate, refetchDetail, dataTier]
  )

  useEffect(() => {
    setFetchingEdit(mutation?.isLoading)
  }, [mutation, setFetchingEdit])

  const RenderForm1 = useMemo(() => {
    if (isEmpty(dataDetailCustomerList?.data?.data)) {
      return null
    }
    return (
      <>
        <Card>
          <CardContent>
            <form>
              <Grid container spacing={6}>
                <Grid item xs={12} sm={4} sx={{ my: 5 }}>
                  <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                    <ImgStyled
                      src={
                        dataDetailCustomerList?.data?.data?.gender === 'M'
                          ? '/images/avatars/1.png'
                          : dataDetailCustomerList?.data?.data?.gender === 'F'
                          ? '/images/avatars/4.png'
                          : '/images/avatars/2.png'
                      }
                      alt='Profile Pic'
                    />
                    <Box>
                      <Typography variant='h6' component='span' sx={{ mb: 2 }}>
                        {dataDetailCustomerList?.data?.data?.name ?? '-'}
                      </Typography>
                      <Box
                        sx={theme => ({
                          backgroundColor:
                            dataDetailCustomerList?.data?.data?.isBlocked ||
                            dataDetailCustomerList?.data?.data?.isSuspend
                              ? '#ffeae9'
                              : '#eefbe5',
                          borderRadius: '16px',
                          color:
                            dataDetailCustomerList?.data?.data?.isBlocked ||
                            dataDetailCustomerList?.data?.data?.isSuspend
                              ? '#ff4d49'
                              : '#72e128',
                          maxWidth: '9ch',
                          p: '0.25rem',
                          textAlign: 'center',
                          alignItems: 'center',
                          marginY: 3
                        })}
                      >
                        {dataDetailCustomerList?.data?.data?.isBlocked
                          ? 'Block'
                          : dataDetailCustomerList?.data?.data?.isSuspend
                          ? 'Suspend'
                          : 'Active'}
                      </Box>
                      <Typography sx={{ mt: 4 }} component='p' variant='caption'>
                        {dataDetailCustomerList?.data?.data?.isBlocked
                          ? dataDetailCustomerList?.data?.data?.blockedReason
                          : dataDetailCustomerList?.data?.data?.isSuspend
                          ? dataDetailCustomerList?.data?.data?.suspendReason
                          : ''}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={4} sx={{ my: 5 }}>
                  <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                    <Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          Member Code :
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.memberCode ?? '-'}
                        </Typography>
                      </Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          Register At:
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.createdAt ?? '-'}
                        </Typography>
                      </Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          No. Handphone:
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.mobilePhoneCode}
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.mobilePhoneNumber ?? '-'}
                        </Typography>
                      </Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          Email address:
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.email ?? '-'}
                        </Typography>
                      </Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          Total Spending:
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.totalSpendingLifetime
                            ? 'Rp. ' +
                              CoreUtilsNumbro.default.formatCurrency(
                                dataDetailCustomerList?.data?.data?.totalSpendingLifetime
                              )
                            : 'Rp. 0' ?? 0}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
                <Grid item xs={12} sm={3} sx={{ my: 5 }}>
                  <Box sx={{ width: '100%', display: 'flex', alignItems: 'center' }}>
                    <Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          Date of Birth :
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.dob
                            ? dataDetailCustomerList?.data?.data?.dob !== '1990-01-01'
                              ? moment(dataDetailCustomerList?.data?.data?.dob).format('DD-MM-YYYY')
                              : '-'
                            : '-'}
                        </Typography>
                      </Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          Tier:
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.tier ?? '-'}
                        </Typography>
                      </Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          Gender:
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.gender ?? '-'}
                        </Typography>
                      </Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          Coins Balance:
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.coinBalance
                            ? CoreUtilsNumbro.default.formatCurrency(dataDetailCustomerList?.data?.data?.coinBalance)
                            : '-' ?? '-'}
                        </Typography>
                      </Box>
                      <Box className='demo-space-x' sx={{ display: 'flex' }}>
                        <Typography variant='body2' sx={{ fontWeight: 900 }}>
                          Total Frequency:
                        </Typography>
                        <Typography variant='body2' sx={{ fontWeight: 400, marginLeft: -3 }}>
                          {dataDetailCustomerList?.data?.data?.totalFrequencyTransactionLifetime ?? 0}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Grid item xs={12} sm={1} sx={{ my: 5 }}>
                    <Box sx={{ width: '100%', display: 'flex' }}>
                      <Button size='large' variant='contained' onClick={toggleModalUpdate}>
                        Edit
                      </Button>
                    </Box>
                  </Grid>
                )}
              </Grid>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [dataDetailCustomerList?.data?.data, ability, router, toggleModalUpdate])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderForm1}
        <Grid item xs={12} md={6}>
          <ModalUpdateMember
            openModal={openModalUpdate}
            toggle={toggleModalUpdate}
            fetchingEdit={fetchingEdit}
            data={dataDetailCustomerList?.data?.data}
            options={dataTier?.data ?? []}
            setFormData={(val: IPropsUpdateCustomerList) => onSubmit(val)}
          />
        </Grid>
      </>
    )
  }, [RenderForm1, dataDetailCustomerList, fetchingEdit, onSubmit, openModalUpdate, toggleModalUpdate, dataTier])
  return RenderMain
}

export default ProfileCustomerList
