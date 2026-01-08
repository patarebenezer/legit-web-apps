// ** React Imports
import { ReactNode, useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import jwt from 'jsonwebtoken'

import * as Utils from '@prpo/utils'
import { CoreAuthActions } from '@prpo/auth'
import { usetGetListDirectRfqApproval, useApproveRfqApproval } from '@prpo/rfq'
import Spinner from '@core/components/spinner'

import { useRouter } from 'next/router'
import { useAppDispatch } from 'prpo/src/hooks/useStore'

// ** MUI Components
import Button from '@mui/material/Button'
import { styled } from '@mui/material/styles'
import Typography, { TypographyProps } from '@mui/material/Typography'
import Box, { BoxProps } from '@mui/material/Box'
import { CircularProgress, Dialog, DialogContent, DialogContentText, DialogTitle, Grid, TextField } from '@mui/material'
import { LoadingButton } from '@mui/lab'

// ** Layout Import
import BlankLayout from '@core/layouts/BlankLayout'

// ** Demo Imports
import FooterIllustrations from 'src/views/pages/misc/FooterIllustrations'
import { Save } from '@mui/icons-material'

// ** Styled Components
const BoxWrapper = styled(Box)<BoxProps>(({ theme }) => ({
  [theme.breakpoints.down('md')]: {
    width: '90vw'
  }
}))

const RfqTitle = styled(Typography)<TypographyProps>(({ theme }) => ({
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.1rem'
  }
}))

const Img = styled('img')(({ theme }) => ({
  marginTop: theme.spacing(10),
  marginBottom: theme.spacing(5),
  [theme.breakpoints.down('lg')]: {
    height: 100,
    marginTop: theme.spacing(10)
    // marginBottom: theme.spacing(10)
  },
  [theme.breakpoints.down('md')]: {
    height: 100
  }
}))

const RfqApprovalConfirmation = () => {
  const router = useRouter()
  const dispatch = useAppDispatch()
  // const rfqToken = useAppSelector((state: any) => state?.auth?.rfq_token)
  // const userdata = useAppSelector((state: any) => state?.auth?.userData)

  const tokenExsist = router.query?.token
  const token = tokenExsist as string
  const decoded: any = jwt.decode(token, { complete: true })

  const [openModal, setOpenModal] = useState<boolean>(false)
  const [approvalType, setApprovalType] = useState<string>('')
  const [btnActionDisabled, setBtnActionDisabled] = useState<boolean>(true)
  const [valueNotes, setValueNotes] = useState<string>('')
  const [loadingBtn, setLoadingBtn] = useState<boolean>(false)

  const toggle = useCallback(() => {
    setOpenModal(!openModal)
  }, [openModal])

  const useGetListRfqApproval = usetGetListDirectRfqApproval({
    rfq_num: decoded?.payload.rfq_num,
    site_code: decoded?.payload.site_code,
    user_id: decoded?.payload.id,
    approver_id: decoded?.payload.approver_id
  })

  const { data, isLoading } = useGetListRfqApproval
  const mutationActionApproval = useApproveRfqApproval()

  useEffect(() => {
    if (token) {
      const rfqTokenSet = {
        token,
        key: router.pathname
      }
      dispatch(CoreAuthActions.authSetRfqToken(rfqTokenSet))
    }
  }, [token, dispatch, router.pathname])

  const onActionApproved = useCallback(() => {
    const updatedBy = {
      user_id: decoded?.payload.id,
      username: decoded?.payload.username,
      userfullname: decoded?.payload.userfullname,
      useremail: decoded?.payload.useremail,
      user_role: decoded?.payload.user_role
    }

    try {
      const rfqNumDesc = data?.rfq_num_desc
      const payload = {
        approver_id: [decoded?.payload.approver_id],
        action: approvalType === 'Notes' ? 'Approved' : 'Rejected',
        notes: valueNotes,
        updated_by: updatedBy
      }
      setLoadingBtn(true)
      mutationActionApproval.mutate(
        {
          ...payload
        },
        {
          onSuccess(data: any) {
            if (data) {
              //set notif success and middleware listen this event
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: `Success ${approvalType === 'Notes' ? 'Approved' : 'Rejected'} RFQ`
                })
              )
              setLoadingBtn(false)
              setOpenModal(false)
              // if (userdata.token) {
              //   router.push('/rfq/approval')
              // } else {
              //   router.push(
              //     `/rfq-approval-success?action=${
              //       approvalType === 'Notes' ? 'Approved' : 'Rejected'
              //     }&rfq_num=${rfqNumDesc}`
              //   )
              // }
              router.push(
                `/rfq-approval-success?action=${
                  approvalType === 'Notes' ? 'Approved' : 'Rejected'
                }&rfq_num=${rfqNumDesc}`
              )
            }
          },
          onError(err) {
            setLoadingBtn(false)
            console.log('err>>response>>submit', err)
          }
        }
      )
    } catch (error) {
      setLoadingBtn(false)
      console.log('err>>response>>submit', error)
    }
  }, [
    decoded?.payload.id,
    decoded?.payload.username,
    decoded?.payload.userfullname,
    decoded?.payload.useremail,
    decoded?.payload.user_role,
    decoded?.payload.approver_id,
    data?.rfq_num_desc,
    approvalType,
    valueNotes,
    mutationActionApproval,
    dispatch,
    router
  ])

  // console.log('rfqToken?.token', rfqToken?.token)
  // console.log('tokenExsist', tokenExsist)
  return (
    <>
      {decoded === null ? (
        <>
          {tokenExsist === undefined ? (
            <Spinner />
          ) : (
            <Box className='content-center'>
              <Box
                sx={{
                  p: 5,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center'
                }}
              >
                <BoxWrapper>
                  <Typography variant='h1' sx={{ mb: 2.5 }}>
                    401
                  </Typography>
                  <Typography variant='h5' sx={{ mb: 2.5, fontSize: '1.5rem !important' }}>
                    You are not authorized! 🔐
                  </Typography>
                  <Typography variant='body2'>You don&prime;t have permission to access this page. Go Home!</Typography>
                </BoxWrapper>
                <Img alt='error-illustration' src='/images/pages/401.png' />
                <Link passHref href='/'>
                  <Button component='a' variant='contained' sx={{ px: 5.5 }}>
                    Back to Home
                  </Button>
                </Link>
              </Box>
              <FooterIllustrations image='/images/pages/misc-401-object.png' />
            </Box>
          )}
        </>
      ) : (
        <Box className='content-center'>
          <Box
            sx={{
              p: 5,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center'
            }}
          >
            <Img alt='error-illustration' src='/images/ismaya-logo.png' />
            <BoxWrapper
              sx={{
                p: 15,
                mt: 10,
                mb: 10,
                backgroundColor: 'rgba(245,245,248, 0.1)',
                borderRadius: 1,
                boxShadow: 1
              }}
            >
              {isLoading ? (
                <CircularProgress disableShrink />
              ) : (
                <>
                  <RfqTitle variant='h4' sx={{ mb: 2.5 }}>
                    {`RFQ Approval Request No. ${data?.rfq_num_desc === undefined ? '-' : data?.rfq_num_desc}`}
                  </RfqTitle>
                  <RfqTitle
                    variant='h5'
                    sx={{
                      letterSpacing: '0.18px'
                    }}
                  >
                    {`${data?.count_rfq_line === undefined ? '-' : data?.count_rfq_line} RFQ ${
                      data?.count_rfq_line > 1 ? 'Lines' : 'Line'
                    }`}
                  </RfqTitle>
                  <RfqTitle
                    variant='h6'
                    sx={{
                      mb: 2.5,
                      letterSpacing: '0.18px'
                    }}
                  >
                    {`Total Rp. ${
                      data?.grand_total === undefined
                        ? '-'
                        : Utils.CoreUtilsNumbro.default.formatCurrency(data?.grand_total)
                    },-`}
                  </RfqTitle>
                </>
              )}
            </BoxWrapper>

            {data?.isAllowAction === undefined || data?.isAllowAction === false ? (
              ''
            ) : (
              <>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                  <Button
                    component='a'
                    variant='contained'
                    sx={{ px: 5.5 }}
                    color='primary'
                    disabled={!data?.isAllowAction}
                    onClick={() => {
                      toggle()
                      setApprovalType('Notes')
                      setBtnActionDisabled(true)
                    }}
                  >
                    Approve
                  </Button>
                  <Button
                    component='a'
                    variant='contained'
                    sx={{ px: 5.5 }}
                    color='error'
                    disabled={!data?.isAllowAction}
                    onClick={() => {
                      toggle()
                      setApprovalType('Reason')
                      setBtnActionDisabled(true)
                    }}
                  >
                    Reject
                  </Button>
                </Box>
              </>
            )}
          </Box>
          <FooterIllustrations image='/images/pages/misc-404-object.png' />
        </Box>
      )}

      <Dialog
        open={openModal}
        // onClose={toggle}
        aria-labelledby='alert-dialog-slide-title'
        fullWidth
        disableEscapeKeyDown
      >
        <DialogTitle id='scroll-dialog-title'>{approvalType.toUpperCase()}</DialogTitle>
        <DialogContent dividers>
          <DialogContentText id='scroll-dialog-description'>
            <TextField
              type='text'
              size='small'
              multiline
              rows={5}
              disabled={false}
              fullWidth
              color='primary'
              onChange={(e: any) => {
                if (e.target.value === '') {
                  setBtnActionDisabled(true)
                  setValueNotes(e.target.value)
                } else {
                  setValueNotes(e.target.value)
                  setBtnActionDisabled(false)
                }
              }}
            />
            <Grid
              item
              xs={12}
              sx={{
                display: 'flex',
                marginTop: 3,
                justifyContent: 'center',
                gap: 3
              }}
            >
              <>
                {approvalType === 'Notes' ? (
                  <>
                    {loadingBtn ? (
                      <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                        Submit
                      </LoadingButton>
                    ) : (
                      <Button
                        type='submit'
                        color='primary'
                        variant='contained'
                        size='medium'
                        onClick={() => {
                          onActionApproved()
                        }}
                      >
                        Submit
                      </Button>
                    )}
                  </>
                ) : (
                  <>
                    {loadingBtn ? (
                      <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                        Submit
                      </LoadingButton>
                    ) : (
                      <Button
                        type='submit'
                        color='primary'
                        variant='contained'
                        size='medium'
                        disabled={btnActionDisabled}
                        onClick={() => {
                          onActionApproved()
                        }}
                      >
                        Submit
                      </Button>
                    )}
                  </>
                )}
                <>
                  {loadingBtn ? (
                    <LoadingButton loading loadingPosition='start' startIcon={<Save />} variant='contained'>
                      Cancel
                    </LoadingButton>
                  ) : (
                    <Button
                      type='submit'
                      color='error'
                      variant='contained'
                      size='medium'
                      onClick={() => {
                        toggle()
                        setValueNotes('')
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                </>
              </>
            </Grid>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </>
  )
}

RfqApprovalConfirmation.guestGuard = true
RfqApprovalConfirmation.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>

export default RfqApprovalConfirmation
