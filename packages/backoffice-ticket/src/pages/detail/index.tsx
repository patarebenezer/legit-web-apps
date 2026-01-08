import React, { FC, SyntheticEvent, useCallback, useEffect, useMemo, useState, useContext } from 'react'
import {
  Tab,
  Typography,
  Card,
  CardContent,
  Grid,
  TextField,
  Box,
  Button,
  FormControlLabel,
  Switch,
  Tooltip,
  IconButton,
  debounce,
  CardHeader,
  Menu,
  MenuItem,
  Divider,
  FormHelperText,
  FormControl,
  RadioGroup,
  Radio
} from '@mui/material'
import { TabContext, TabList, TabPanel } from '@mui/lab'
import { useRouter } from 'next/router'
import {
  useAddLanding,
  useDeleteTicket,
  useExportFileHistory,
  useGetDetailEvent,
  useGetDetailLandingPage,
  useGetListTableEventTicket,
  useGetListTableEventTicketHistory,
  useUpdateEvent
} from 'src/hooks'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
//third party
import { get, isEmpty } from 'lodash'
import { useForm } from 'react-hook-form'
//components
import { Dropzone, ModalUpdate, ModalDelete } from 'src/components'
import * as Utils from '@backoffice/utils'
import { IListTicket, IPropsEvent, IPropsLanding } from 'src/types'
import Breadcrumbs from '@mui/material/Breadcrumbs'
import Link from '@mui/material/Link'
import { FileUploadOutlined, Refresh, Save, Search } from '@mui/icons-material'
import moment from 'moment'
import MaterialReactTable from 'material-react-table'
import columns from './column'
import columnsHistory from './columnHistory'
import type { PaginationState, ColumnFiltersState } from '@tanstack/react-table'
import { EditorState, convertToRaw, ContentState, convertFromHTML } from 'draft-js'
import draftToHtml from 'draftjs-to-html'
import { AbilityContext } from 'backoffice/src/layouts/components/acl/Can'

type IProps = {
  eventId: string
  status: string
}

const MainDetail: FC<IProps> = props => {
  const { eventId, status } = props
  const ability = useContext(AbilityContext)
  const [value, setValueTab] = useState<string>('1')
  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setValueTab(newValue)
  }
  const router = useRouter()
  const mutationLanding = useAddLanding({ eventId })
  const mutationUpdate = useUpdateEvent({ eventId })
  const mutationExport = useExportFileHistory({ eventId })
  const { data: dataDetail } = useGetDetailEvent({ eventId })
  const { data: dataDetailLandingPage } = useGetDetailLandingPage({ eventId })
  const dispatch = useAppDispatch()
  const mutationDelete = useDeleteTicket()
  const [ticketSelected, setTicketSelected] = useState<string>()
  const [isModalDeleteOpen, setIsModalDeleteOpen] = useState<boolean>(false)
  const [isModalCreateOpen, setIsModalCreateOpen] = useState<boolean>(false)
  const [imgUrl, setImgUrl] = useState<any>(null)
  const [isBigEvent, setIsBigEvent] = useState<boolean>(false)
  const [isLandingPage, setIsLandingPage] = useState<boolean>(false)
  const [globalFilter, setGlobalFilter] = useState<string>('')
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilterHistory, setGlobalFilterHistory] = useState<string>('')
  const [anchorEl, setAnchorEl] = useState<Element | null>(null)
  const handleDropdownOpen = (event: React.SyntheticEvent) => {
    setAnchorEl(event.currentTarget)
  }
  const [selectedDate, setSelectedDate] = useState<string | undefined>(undefined)
  const [selectedDateGo, setSelectedDateGo] = useState<string | undefined>(undefined)
  const [isDataSearch, setIsDataSearch] = useState<string>('')
  const [isDataSearchGo, setIsDataSearchGo] = useState<string>('')
  const [statusDesc, setIsStatusDesc] = useState<string>('')
  const [nextButton, setIsNextButton] = useState<boolean>(false)
  const [nextButtonLanding, setIsNextButtonLanding] = useState<boolean>(false)
  const [onSearch, setOnSearch] = useState<boolean>(false)
  const handleDropdownClose = useCallback(
    (url?: string) => {
      if (url) {
        router.push(url)
      }
      setAnchorEl(null)
    },
    [router]
  )
  const [pagination, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePagination, setCachePagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [paginationHistory, setPaginationHistory] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })
  const [cachePaginationHistory, setCachePaginationHistory] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10
  })

  const [description, setDescription] = useState({
    htmlValue: '<p></p>',
    editorState: EditorState.createEmpty()
  })

  const onEditorStateChange = (editorValue: any) => {
    const editorStateInHtml = draftToHtml(convertToRaw(editorValue.getCurrentContent()))

    setDescription({
      htmlValue: editorStateInHtml,
      editorState: editorValue
    })
  }

  //query get list table
  const { data, isError, isFetching, isLoading, refetch } = useGetListTableEventTicket({
    globalFilter,
    pagination,
    eventId
  })

  const {
    register,
    handleSubmit,
    watch,
    setError,
    setValue,
    clearErrors,
    formState: { errors }
  } = useForm<IPropsEvent>({})
  const watchStateDesc = watch()

  useEffect(() => {
    const { query } = router
    const valueFromQuery = query.from
    if (valueFromQuery) {
      if (typeof valueFromQuery === 'string') {
        if (valueFromQuery === 'ticket') setValueTab('3')
      }
    }
  }, [router, router.query])

  const getInitialState = (defaultValue: any) => {
    if (defaultValue) {
      const blocksFromHtml = convertFromHTML(defaultValue)
      const { contentBlocks, entityMap } = blocksFromHtml
      const contentState = ContentState.createFromBlockArray(contentBlocks, entityMap)
      return EditorState.createWithContent(contentState)
    } else {
      return EditorState.createEmpty()
    }
  }

  useEffect(() => {
    if (!isEmpty(dataDetail?.data?.data)) {
      setValue('status', dataDetail?.data?.data?.status)
      setValue('isBigEvent', dataDetail?.data?.data?.isBigEvent)
      setValue('eventName', dataDetail?.data?.data?.eventName)
      setValue('locationName', dataDetail?.data?.data?.locationName)
      setValue('urlImage', dataDetail?.data?.data?.urlImage)
      setValue('longitude', dataDetail?.data?.data?.longitude)
      setValue('latitude', dataDetail?.data?.data?.latitude)
      setValue('startDatetime', dataDetail?.data?.data?.startDatetime)
      setValue('endDatetime', dataDetail?.data?.data?.endDatetime)
      setImgUrl(dataDetail?.data?.data?.urlImage)
      setIsBigEvent(dataDetail?.data?.data?.isBigEvent)
      // setValue('description', dataDetail?.data?.data?.description)
      setImgUrl(dataDetail?.data?.data?.urlImage)
      setIsBigEvent(dataDetail?.data?.data?.isBigEvent)
      // const initialState = getInitialState(dataDetail?.data?.data?.description)
      // setDescription({
      //   htmlValue: dataDetail?.data?.data?.description ? dataDetail?.data?.data?.description : '<p></p>',
      //   editorState: initialState
      // })
    }
  }, [setValue, dataDetail?.data?.data])

  useEffect(() => {
    if (!isEmpty(dataDetailLandingPage?.data?.data)) {
      setIsLandingPage(dataDetailLandingPage?.data?.data?.hasLandingPage)
    }
  }, [setValue, dataDetailLandingPage?.data?.data])

  const searchColumn = useCallback((value: any, value2: any) => {
    let newValue = value?.find((e: any) => e?.id === value2)
    return newValue?.value
  }, [])

  const {
    data: dataHistory,
    isError: isErrorHistory,
    isFetching: isFetchingHistory,
    isLoading: isLoadingHistory,
    refetch: refetchHistory
  } = useGetListTableEventTicketHistory({
    search: isDataSearchGo,
    date: selectedDateGo === 'Invalid date' ? '' : selectedDateGo,
    globalFilter: globalFilterHistory,
    pagination: paginationHistory,
    eventId,
    onSearch,
    ...(columnFilters?.find((e: any) => e?.id === 'status') !== undefined
      ? { status: searchColumn(columnFilters, 'status') }
      : {})
  })

  //function column actions
  const onClickTicketDetail = useCallback(
    (row: IListTicket) => {
      router.push(`/ticket/detail-ticketing/${row.id}/${eventId}/${row.status}?value=detail/statusEvent=${status}`)
    },
    [eventId, router, status]
  )

  const toggleModalDelete = useCallback(() => {
    setIsModalDeleteOpen(!isModalDeleteOpen)
  }, [isModalDeleteOpen])

  const toggleModalCreate = useCallback(() => {
    setIsModalCreateOpen(!isModalCreateOpen)
  }, [isModalCreateOpen])

  const onClickOpenModalDelete = useCallback(
    (data: IListTicket) => {
      setTicketSelected(data?.id)
      toggleModalDelete()
    },
    [toggleModalDelete]
  )

  const handleDeleteData = useCallback(() => {
    toggleModalDelete()
    try {
      mutationDelete.mutate(
        {
          ticketId: ticketSelected,
          eventId: eventId
        },
        {
          onSuccess(data) {
            if (data) {
              refetch()
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'success',
                  msg: 'Ticket Successfully Deleted'
                })
              )
            }
          },
          onError(err) {
            console.log('err>>response>>delete', err)
          }
        }
      )
    } catch (error) {
      console.log('err>>response>>delete', error)
    }
  }, [dispatch, eventId, mutationDelete, refetch, ticketSelected, toggleModalDelete])

  //function pagination
  const debouncedResults = useMemo(() => debounce(fn => fn(), 500), [])
  const handleChangeSearch = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPagination(cachePagination)
        } else {
          setPagination({
            pageIndex: 0,
            pageSize: cachePagination.pageSize
          })
        }
        setGlobalFilter(value)
      })
    },
    [cachePagination, debouncedResults]
  )

  const handleChangeColumnFilter = useCallback(
    (value: any) => {
      debouncedResults(() => {
        setColumnFilters(value)
      })
    },
    [debouncedResults]
  )

  const handleChangePagination = useCallback((value: any) => {
    setPagination(value)
    setCachePagination(value)
  }, [])

  const handleChangeSearchHistory = useCallback(
    (value: string) => {
      debouncedResults(() => {
        if (!value) {
          setPaginationHistory(cachePaginationHistory)
        } else {
          setPaginationHistory({
            pageIndex: 0,
            pageSize: cachePaginationHistory.pageSize
          })
        }
        setGlobalFilterHistory(value)
      })
    },
    [cachePaginationHistory, debouncedResults]
  )

  const handleChangePaginationHistory = useCallback((value: any) => {
    setPaginationHistory(value)
    setCachePaginationHistory(value)
  }, [])

  const { handleSubmit: handleSubmitLanding } = useForm<IPropsLanding>({})

  //top toolbar
  const renderToolbar = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '2rem',
          p: '0.5rem',
          justifyContent: 'space-between',
          width: '100%'
        }}
      >
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}></Box>
        <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
          <Tooltip arrow title='Refresh Data'>
            <IconButton onClick={() => refetch()}>
              <Refresh sx={{ color: '#666CFF' }} />
            </IconButton>
          </Tooltip>
          {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
            <>
              <Button
                color='primary'
                onClick={() => {
                  clearErrors()
                  if (
                    !watchStateDesc?.eventName ||
                    !imgUrl ||
                    // /<p><\/p>/g.test(description.htmlValue) ||
                    !watchStateDesc?.locationName ||
                    !watchStateDesc?.longitude ||
                    !watchStateDesc?.latitude ||
                    !watchStateDesc?.startDatetime ||
                    !watchStateDesc?.endDatetime
                  ) {
                    if (!watchStateDesc?.eventName) {
                      setError('eventName', {
                        type: 'manual',
                        message: 'This is required'
                      })
                    }

                    if (!watchStateDesc?.locationName) {
                      setError('locationName', {
                        type: 'manual',
                        message: 'This is required'
                      })
                    }

                    if (!imgUrl) {
                      dispatch(
                        Utils.utilActions.UtilsShowAlert({
                          type: 'error',
                          msg: 'Image Required'
                        })
                      )
                    }

                    // if (/<p><\/p>/g.test(description.htmlValue)) {
                    //   dispatch(
                    //     Utils.utilActions.UtilsShowAlert({
                    //       type: 'error',
                    //       msg: 'Description Required'
                    //     })
                    //   )
                    // }

                    if (!watchStateDesc?.longitude) {
                      setError('longitude', {
                        type: 'manual',
                        message: 'This is required'
                      })
                    }

                    if (!watchStateDesc?.latitude) {
                      setError('latitude', {
                        type: 'manual',
                        message: 'This is required'
                      })
                    }

                    if (!watchStateDesc?.startDatetime) {
                      setError('startDatetime', {
                        type: 'manual',
                        message: 'This is required'
                      })
                    }

                    if (!watchStateDesc?.endDatetime) {
                      setError('endDatetime', {
                        type: 'manual',
                        message: 'This is required'
                      })
                    }
                    setValueTab('1')
                  } else {
                    router.push(`/ticket/add-ticketing/${eventId}?value=detail/statusEvent=${status}`)
                  }
                }}
                variant='contained'
              >
                Add New Ticket
              </Button>
            </>
          )}
        </Box>
      </Box>
    )
  }, [
    ability,
    clearErrors,
    // description.htmlValue,
    dispatch,
    eventId,
    imgUrl,
    refetch,
    router,
    setError,
    status,
    watchStateDesc?.endDatetime,
    watchStateDesc?.eventName,
    watchStateDesc?.latitude,
    watchStateDesc?.locationName,
    watchStateDesc?.longitude,
    watchStateDesc?.startDatetime
  ])

  const onExportFile = useCallback(
    (type: string) => {
      setAnchorEl(null)
      mutationExport.mutate(
        {
          exportType: type,
          limit: pagination.pageSize,
          orderBy: 'createdAt',
          pageIndex: 0,
          ...(globalFilter !== '' ? { search: globalFilter } : {}),
          sortBy: 'asc'
        },
        {
          onSuccess(response: any) {
            if (response) {
              const fileName = `${dataDetail?.data?.data?.eventName}_History.${type === 'CSV' ? 'csv' : 'xlsx'}`
              const url = window.URL.createObjectURL(new Blob([response?.data]))
              const link = document.createElement('a')
              link.href = url
              link.setAttribute('download', fileName)
              document.body.appendChild(link)
              link.click()
            } else {
              dispatch(
                Utils.utilActions.UtilsShowAlert({
                  type: 'error',
                  msg: 'Error Export'
                })
              )
            }
          }
        }
      )
    },
    [mutationExport, pagination.pageSize, globalFilter, dataDetail?.data?.data?.eventName, dispatch]
  )

  const renderToolbarHistory = useCallback(() => {
    return (
      <Box
        sx={{
          display: 'flex',
          gap: '2rem',
          p: '0.5rem',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          width: '100%'
        }}
      >
        {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
          <>
            <Box sx={{ display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' }}>
              <Tooltip arrow title='Refresh Data'>
                <IconButton onClick={() => refetchHistory()}>
                  <Refresh sx={{ color: '#666CFF' }} />
                </IconButton>
              </Tooltip>
              <Button
                color='secondary'
                startIcon={<FileUploadOutlined />}
                variant='outlined'
                onClick={handleDropdownOpen}
              >
                Export
              </Button>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={() => handleDropdownClose()}
                sx={{ '& .MuiMenu-paper': { width: 230 } }}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left'
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left'
                }}
              >
                <MenuItem onClick={() => onExportFile('EXCEL')} sx={{ py: 2 }}>
                  Excel
                </MenuItem>
                <Divider sx={{ mt: 0, mb: 1 }} />
                <MenuItem onClick={() => onExportFile('CSV')} sx={{ py: 2 }}>
                  CSV
                </MenuItem>
              </Menu>
            </Box>
          </>
        )}
        <Grid item xs={12} md={3}></Grid>
        <Grid item xs={12} md={3}>
          <Box display='flex' alignItems='center' gap='1rem'>
            <TextField
              size='small'
              className='form-control'
              label='Search'
              fullWidth
              id='outlined-search'
              placeholder='Enter Search'
              onChange={e => {
                setIsDataSearch(e?.target?.value)
              }}
              value={isDataSearch}
            />
            <TextField
              size='small'
              value={selectedDate || ''}
              onChange={e => {
                const enteredDate = e.target.value
                const formattedDate = moment(enteredDate).format('YYYY-MM-DD')
                setSelectedDate(formattedDate)
              }}
              type='date'
              fullWidth
              InputLabelProps={{
                shrink: true
              }}
              sx={{
                border: 'none',
                '&:focus': {
                  border: 'none' // Remove border on focus
                }
              }}
            />
            <Button
              color='primary'
              sx={{ w: '40px', h: '40px' }}
              onClick={() => {
                setIsDataSearchGo(isDataSearch)
                setSelectedDateGo(selectedDate)
                setOnSearch(true)
              }}
              startIcon={<Search />}
              variant='contained'
            ></Button>
          </Box>
        </Grid>
      </Box>
    )
  }, [
    ability,
    anchorEl,
    handleDropdownClose,
    isDataSearch,
    onExportFile,
    refetchHistory,
    router.pathname,
    selectedDate
  ])

  const onSubmitLanding = useCallback(() => {
    clearErrors()

    if (
      !watchStateDesc?.eventName ||
      !imgUrl ||
      // /<p><\/p>/g.test(description.htmlValue) ||
      !watchStateDesc?.locationName ||
      !watchStateDesc?.longitude ||
      !watchStateDesc?.latitude ||
      !watchStateDesc?.startDatetime ||
      !watchStateDesc?.endDatetime
    ) {
      if (!watchStateDesc?.eventName) {
        setError('eventName', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.locationName) {
        setError('locationName', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!imgUrl) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Required'
          })
        )
      }

      // if (/<p><\/p>/g.test(description.htmlValue)) {
      //   dispatch(
      //     Utils.utilActions.UtilsShowAlert({
      //       type: 'error',
      //       msg: 'Description Required'
      //     })
      //   )
      // }

      if (!watchStateDesc?.longitude) {
        setError('longitude', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.latitude) {
        setError('latitude', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.startDatetime) {
        setError('startDatetime', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.endDatetime) {
        setError('endDatetime', {
          type: 'manual',
          message: 'This is required'
        })
      }
      setValueTab('1')
    } else {
      mutationLanding.mutate(
        {
          hasLandingPage: isLandingPage
        },
        {
          onSuccess(data: any) {
            if (data) {
              if (!nextButtonLanding) {
                router.push('/ticket')
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Event Landing Successfully Submited'
                  })
                )
              } else {
                setValueTab('3')
              }
            }
          },
          onError(err) {
            console.log('error submit add landing', err)
          }
        }
      )
    }
  }, [
    clearErrors,
    // description.htmlValue,
    dispatch,
    imgUrl,
    isLandingPage,
    mutationLanding,
    nextButtonLanding,
    router,
    setError,
    watchStateDesc?.endDatetime,
    watchStateDesc?.eventName,
    watchStateDesc?.latitude,
    watchStateDesc?.locationName,
    watchStateDesc?.longitude,
    watchStateDesc?.startDatetime
  ])

  const handleCreateData = useCallback(() => {
    toggleModalCreate()

    clearErrors()

    if (
      !watchStateDesc?.eventName ||
      !imgUrl ||
      // /<p><\/p>/g.test(description.htmlValue) ||
      !watchStateDesc?.locationName ||
      !watchStateDesc?.longitude ||
      !watchStateDesc?.latitude ||
      !watchStateDesc?.startDatetime ||
      !watchStateDesc?.endDatetime
    ) {
      if (!watchStateDesc?.eventName) {
        setError('eventName', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.locationName) {
        setError('locationName', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!imgUrl) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Required'
          })
        )
      }

      // if (/<p><\/p>/g.test(description.htmlValue)) {
      //   dispatch(
      //     Utils.utilActions.UtilsShowAlert({
      //       type: 'error',
      //       msg: 'Description Required'
      //     })
      //   )
      // }

      if (!watchStateDesc?.longitude) {
        setError('longitude', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.latitude) {
        setError('latitude', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.startDatetime) {
        setError('startDatetime', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.endDatetime) {
        setError('endDatetime', {
          type: 'manual',
          message: 'This is required'
        })
      }
      setValueTab('1')
    } else {
      try {
        if (!imgUrl) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Image Required'
            })
          )
          return
        }
        mutationLanding.mutate(
          {
            hasLandingPage: isLandingPage
          },
          {
            onSuccess(data: any) {
              console.log('successlanding', data)
            },
            onError(err) {
              console.log('error submit add landing', err)
            }
          }
        )
        mutationUpdate.mutate(
          {
            eventName: watchStateDesc?.eventName,
            // description: description?.htmlValue,
            locationName: watchStateDesc?.locationName,
            longitude: watchStateDesc?.longitude,
            latitude: watchStateDesc?.latitude,
            isBigEvent: isBigEvent,
            startDatetime: moment(watchStateDesc?.startDatetime).format('yyyy-MM-DD HH:mm:ss'),
            endDatetime: moment(watchStateDesc?.endDatetime).format('yyyy-MM-DD HH:mm:ss'),
            urlImage: imgUrl?.data?.data?.link ? imgUrl?.data?.data?.link : imgUrl ?? null,
            status:
              statusDesc === 'ACTIVE' && status === 'DRAFT'
                ? 'ACTIVE'
                : statusDesc === 'ACTIVE'
                ? watchStateDesc?.status
                : statusDesc
          },
          {
            onSuccess(data: any) {
              if (data) {
                router.push('/ticket')
                dispatch(
                  Utils.utilActions.UtilsShowAlert({
                    type: 'success',
                    msg: 'Event Successfully Submited'
                  })
                )
              }
            },
            onError(err: any) {
              console.log('error submit edit event', err)
            }
          }
        )
      } catch (error) {
        console.log('error submit edit event::', error)
      }
    }
  }, [
    toggleModalCreate,
    clearErrors,
    watchStateDesc?.eventName,
    watchStateDesc?.locationName,
    watchStateDesc?.longitude,
    watchStateDesc?.latitude,
    watchStateDesc?.startDatetime,
    watchStateDesc?.endDatetime,
    watchStateDesc?.status,
    imgUrl,
    // description.htmlValue,
    setError,
    dispatch,
    mutationLanding,
    isLandingPage,
    mutationUpdate,
    isBigEvent,
    statusDesc,
    status,
    router
  ])

  const onSubmit = useCallback(() => {
    clearErrors()
    if (
      !watchStateDesc?.eventName ||
      !imgUrl ||
      // /<p><\/p>/g.test(description.htmlValue) ||
      !watchStateDesc?.locationName ||
      !watchStateDesc?.latitude ||
      !watchStateDesc?.longitude ||
      !watchStateDesc?.startDatetime ||
      !watchStateDesc?.endDatetime
    ) {
      if (!watchStateDesc?.eventName) {
        setError('eventName', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!imgUrl) {
        dispatch(
          Utils.utilActions.UtilsShowAlert({
            type: 'error',
            msg: 'Image Required'
          })
        )
      }

      // if (/<p><\/p>/g.test(description.htmlValue)) {
      //   dispatch(
      //     Utils.utilActions.UtilsShowAlert({
      //       type: 'error',
      //       msg: 'Description Required'
      //     })
      //   )
      // }

      if (!watchStateDesc?.locationName) {
        setError('locationName', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.longitude) {
        setError('longitude', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.latitude) {
        setError('latitude', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.startDatetime) {
        setError('startDatetime', {
          type: 'manual',
          message: 'This is required'
        })
      }

      if (!watchStateDesc?.endDatetime) {
        setError('endDatetime', {
          type: 'manual',
          message: 'This is required'
        })
      }
      setValueTab('1')
    } else {
      if (statusDesc === 'DRAFT') {
        try {
          if (!imgUrl) {
            dispatch(
              Utils.utilActions.UtilsShowAlert({
                type: 'error',
                msg: 'Image Required'
              })
            )
            return
          }
          mutationUpdate.mutate(
            {
              eventName: watchStateDesc?.eventName,
              // description: description?.htmlValue,
              locationName: watchStateDesc?.locationName,
              longitude: watchStateDesc?.longitude,
              latitude: watchStateDesc?.latitude,
              isBigEvent: isBigEvent,
              startDatetime: moment(watchStateDesc?.startDatetime).format('yyyy-MM-DD HH:mm:ss'),
              endDatetime: moment(watchStateDesc?.endDatetime).format('yyyy-MM-DD HH:mm:ss'),
              urlImage: imgUrl?.data?.data?.link ? imgUrl?.data?.data?.link : imgUrl ?? null,
              status: 'DRAFT'
            },
            {
              onSuccess(data: any) {
                if (data) {
                  router.push('/ticket')
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Event Successfully Submited'
                    })
                  )
                }
              },
              onError(err: any) {
                console.log('error submit edit event', err)
              }
            }
          )
        } catch (error) {
          console.log('error submit edit event::', error)
        }
      } else {
        setIsModalCreateOpen(true)
      }
    }
  }, [
    clearErrors,
    watchStateDesc?.eventName,
    watchStateDesc?.locationName,
    watchStateDesc?.latitude,
    watchStateDesc?.longitude,
    watchStateDesc?.startDatetime,
    watchStateDesc?.endDatetime,
    imgUrl,
    // description.htmlValue,
    setError,
    dispatch,
    statusDesc,
    mutationUpdate,
    isBigEvent,
    router
  ])

  const onSubmitDescription = useCallback(
    (val: IPropsEvent) => {
      try {
        if (!imgUrl) {
          dispatch(
            Utils.utilActions.UtilsShowAlert({
              type: 'error',
              msg: 'Image Required'
            })
          )
          return
        }
        mutationUpdate.mutate(
          {
            ...val,
            // description: description?.htmlValue,
            isBigEvent: isBigEvent,
            startDatetime: moment(val?.startDatetime).format('yyyy-MM-DD HH:mm:ss'),
            endDatetime: moment(val?.endDatetime).format('yyyy-MM-DD HH:mm:ss'),
            urlImage: imgUrl?.data?.data?.link ? imgUrl?.data?.data?.link : imgUrl ?? null,
            status:
              statusDesc === 'ACTIVE' && status === 'DRAFT'
                ? 'ACTIVE'
                : statusDesc === 'ACTIVE'
                ? val?.status
                : statusDesc
          },
          {
            onSuccess(data: any) {
              if (data) {
                if (!nextButton) {
                  router.push('/ticket')
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Event Successfully Submited'
                    })
                  )
                } else {
                  setValueTab('2')
                }
              }
            },
            onError(err) {
              console.log('error submit event', err)
            }
          }
        )
      } catch (error) {
        console.log('error submit event::', error)
      }
    },
    [status, dispatch, imgUrl, isBigEvent, mutationUpdate, nextButton, router, statusDesc]
  )

  const RenderDescription = useMemo(() => {
    return (
      <>
        <Card>
          <CardContent>
            <form autoComplete='off' onSubmit={handleSubmit(onSubmitDescription)}>
              <Grid container spacing={5}>
                <Grid item xs={12}>
                  <FormControlLabel
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    control={
                      <Switch
                        className='mt-2 mb-2 me-1 mb-sm-8'
                        onChange={(_, val) => {
                          setIsBigEvent(val)
                        }}
                        checked={isBigEvent}
                      />
                    }
                    label='Big Event'
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    {...register('eventName', { required: 'This is required.' })}
                    className='form-control'
                    label='Event Name'
                    onChange={e => {
                      setValue('eventName', e?.target?.value)
                      clearErrors('eventName')
                    }}
                    placeholder='Choose Event Name'
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    size='small'
                    id='outlined-search'
                    color='error'
                    error={get(errors, 'eventName.message', '') === '' ? false : true}
                  />
                  {errors.eventName && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.eventName.message}</FormHelperText>
                  )}
                </Grid>
                {/* <Grid item xs={12}>
                  <Typography variant='body2'>Description</Typography>
                  <EditorControlled
                    toolbarHidden={false}
                    editorState={description.editorState}
                    handlePastedText={() => false}
                    readOnly={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    onEditorStateChange={onEditorStateChange}
                    placeholder='Placeholder Description'
                    editorStyle={{
                      border: '1px solid #CED4DA',
                      paddingLeft: '15px',
                      paddingRight: '15px',
                      paddingTop: '5px',
                      paddingBottom: '5px',
                      borderRadius: '5px',
                      height: '135px'
                    }}
                  />
                </Grid> */}
                <Grid item xs={12}>
                  <Typography variant='body1'>Image</Typography>
                  <Dropzone
                    setLinkImage={setImgUrl}
                    linkImage={imgUrl}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Typography variant='body1'>Event Date</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    id='date'
                    size='small'
                    label='From'
                    type='datetime-local'
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    fullWidth
                    {...register('startDatetime', {
                      required: 'This is required.'
                    })}
                    onChange={(e: any) => {
                      setValue('startDatetime', e.target.value)
                      setValue('endDatetime', '')
                    }}
                    InputLabelProps={{
                      shrink: true
                    }}
                    color='error'
                    error={get(errors, 'startDatetime.message', '') === '' ? false : true}
                  />
                  {errors.startDatetime && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.startDatetime.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    id='date'
                    size='small'
                    label='To'
                    type='datetime-local'
                    fullWidth
                    {...register('endDatetime', {
                      required: 'This is required.'
                    })}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    InputLabelProps={{
                      shrink: true
                    }}
                    inputProps={{ min: moment().format('YYYY-MM-DDTHH:mm') }}
                    color='error'
                    error={get(errors, 'endDatetime.message', '') === '' ? false : true}
                  />
                  {errors.endDatetime && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.endDatetime.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    {...register('locationName', { required: 'This is required.' })}
                    className='form-control'
                    label='Location Name'
                    placeholder='Choose Location Name'
                    fullWidth
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    onChange={e => {
                      setValue('locationName', e?.target?.value)
                      clearErrors('locationName')
                    }}
                    size='small'
                    InputLabelProps={{ shrink: true }}
                    id='outlined-search'
                    color='error'
                    error={get(errors, 'locationName.message', '') === '' ? false : true}
                  />
                  {errors.locationName && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.locationName.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    {...register('longitude', { required: 'This is required.' })}
                    className='form-control'
                    label='Longitude'
                    placeholder='Choose Longitude'
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    onChange={e => {
                      setValue('longitude', e?.target?.value)
                      clearErrors('longitude')
                    }}
                    size='small'
                    id='outlined-search'
                    color='error'
                    error={get(errors, 'longitude.message', '') === '' ? false : true}
                  />
                  {errors.longitude && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.longitude.message}</FormHelperText>
                  )}
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    {...register('latitude', { required: 'This is required.' })}
                    className='form-control'
                    label='Latitude'
                    placeholder='Choose Latitude'
                    fullWidth
                    onChange={e => {
                      setValue('latitude', e?.target?.value)
                      clearErrors('latitude')
                    }}
                    size='small'
                    disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                    id='outlined-search'
                    InputLabelProps={{ shrink: true }}
                    color='error'
                    error={get(errors, 'latitude.message', '') === '' ? false : true}
                  />
                  {errors.latitude && (
                    <FormHelperText sx={{ color: 'error.main' }}>{errors.latitude.message}</FormHelperText>
                  )}
                </Grid>
                {status !== 'DRAFT' && (
                  <Grid item xs={12}>
                    <Typography variant='body2'>Status</Typography>
                    <FormControl fullWidth required>
                      <RadioGroup
                        sx={{ paddingLeft: 3 }}
                        aria-labelledby='demo-controlled-radio-buttons-group'
                        name='controlled-radio-buttons-group'
                        row
                        defaultValue={status}
                      >
                        <FormControlLabel
                          value='ACTIVE'
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            />
                          }
                          label='Active'
                        />
                        <FormControlLabel
                          value='INACTIVE'
                          control={
                            <Radio
                              size='small'
                              {...register('status', {
                                required: 'This is required'
                              })}
                              disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                            />
                          }
                          label='Inactive'
                        />
                      </RadioGroup>
                    </FormControl>
                  </Grid>
                )}
              </Grid>
              <Box
                sx={{
                  display: 'flex',
                  width: '100%',
                  gap: 3,
                  justifyContent: 'space-between',
                  mt: '26px'
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    gap: 3
                  }}
                >
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutationUpdate?.isLoading}
                    onClick={() => {
                      router.push(`/ticket`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 3,
                      justifyContent: 'space-between'
                    }}
                  >
                    {status === 'DRAFT' && (
                      <Button
                        size='medium'
                        color='primary'
                        variant='contained'
                        type='submit'
                        onClick={() => {
                          setIsStatusDesc('DRAFT')
                        }}
                        startIcon={<Save />}
                        disabled={mutationUpdate?.isLoading}
                      >
                        Save as Draft
                      </Button>
                    )}
                    <Button
                      size='medium'
                      color='primary'
                      type='submit'
                      onClick={() => {
                        status === 'DRAFT' ? setIsStatusDesc('DRAFT') : setIsStatusDesc('ACTIVE')
                        setIsNextButton(true)
                      }}
                      startIcon={<Save />}
                      variant='contained'
                      disabled={
                        mutationUpdate?.isLoading ||
                        !watchStateDesc?.eventName ||
                        !imgUrl ||
                        // /<p><\/p>/g.test(description.htmlValue) ||
                        !watchStateDesc?.locationName ||
                        !watchStateDesc?.longitude ||
                        !watchStateDesc?.latitude ||
                        !watchStateDesc?.startDatetime ||
                        !watchStateDesc?.endDatetime
                      }
                    >
                      {status === 'DRAFT' ? 'Next' : 'Save'}
                    </Button>
                  </Box>
                )}
              </Box>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    handleSubmit,
    onSubmitDescription,
    ability,
    router,
    isBigEvent,
    register,
    errors,
    // description.editorState,
    // description.htmlValue,
    imgUrl,
    status,
    mutationUpdate?.isLoading,
    watchStateDesc?.eventName,
    watchStateDesc?.locationName,
    watchStateDesc?.longitude,
    watchStateDesc?.latitude,
    watchStateDesc?.startDatetime,
    watchStateDesc?.endDatetime,
    setValue,
    clearErrors
  ])

  const RenderLanding = useMemo(() => {
    return (
      <>
        <Card>
          <CardContent>
            <form onSubmit={handleSubmitLanding(onSubmitLanding)}>
              <Grid container spacing={5}>
                <Grid item xs={12} sm={2}>
                  <Typography variant='body1'>Event Name</Typography>
                </Grid>
                <Grid item xs={12} sm={0.25}>
                  <Typography variant='body1'>:</Typography>
                </Grid>
                <Grid item xs={12} sm={8.75}>
                  <Typography variant='body1'>{watchStateDesc?.eventName ? watchStateDesc?.eventName : '-'}</Typography>
                </Grid>
                <Grid item xs={12} sm={2}>
                  <Typography variant='body1'>Periode</Typography>
                </Grid>
                <Grid item xs={12} sm={0.25}>
                  <Typography variant='body1'>:</Typography>
                </Grid>
                <Grid item xs={12} sm={8.75}>
                  <Typography variant='body1'>
                    {watchStateDesc?.startDatetime ? moment(watchStateDesc?.startDatetime).format('DD/MM/YYYY') : ''} -{' '}
                    {watchStateDesc?.endDatetime ? moment(watchStateDesc?.endDatetime).format('DD/MM/YYYY') : ''}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant='body1'></Typography>
                </Grid>
              </Grid>
              <Card sx={{ marginLeft: 1, marginTop: 3, width: '30%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant='body1'>Landing Page</Typography>
                    <FormControlLabel
                      disabled={!ability?.can('MANAGE', '/' + router.pathname.split('/')[1])}
                      control={
                        <Switch
                          onChange={(_, val) => {
                            setIsLandingPage(val)
                          }}
                          checked={isLandingPage}
                        />
                      }
                      label=''
                    />
                  </Box>
                </CardContent>
              </Card>
              <Box
                sx={{
                  display: 'flex',
                  width: '100%',
                  gap: 3,
                  justifyContent: 'space-between',
                  mt: '26px'
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    gap: 3
                  }}
                >
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutationUpdate?.isLoading}
                    onClick={() => {
                      router.push(`/ticket`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 3,
                      justifyContent: 'space-between'
                    }}
                  >
                    {status === 'DRAFT' && (
                      <Button
                        size='medium'
                        color='primary'
                        type='submit'
                        variant='contained'
                        startIcon={<Save />}
                        disabled={mutationLanding?.isLoading}
                        onClick={() => {
                          clearErrors()
                          if (
                            !watchStateDesc?.eventName ||
                            !imgUrl ||
                            // /<p><\/p>/g.test(description.htmlValue) ||
                            !watchStateDesc?.locationName ||
                            !watchStateDesc?.longitude ||
                            !watchStateDesc?.latitude ||
                            !watchStateDesc?.startDatetime ||
                            !watchStateDesc?.endDatetime
                          ) {
                            if (!watchStateDesc?.eventName) {
                              setError('eventName', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!imgUrl) {
                              dispatch(
                                Utils.utilActions.UtilsShowAlert({
                                  type: 'error',
                                  msg: 'Image Required'
                                })
                              )
                            }

                            // if (/<p><\/p>/g.test(description.htmlValue)) {
                            //   dispatch(
                            //     Utils.utilActions.UtilsShowAlert({
                            //       type: 'error',
                            //       msg: 'Description Required'
                            //     })
                            //   )
                            // }

                            if (!watchStateDesc?.locationName) {
                              setError('locationName', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!watchStateDesc?.longitude) {
                              setError('longitude', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!watchStateDesc?.latitude) {
                              setError('latitude', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!watchStateDesc?.startDatetime) {
                              setError('startDatetime', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!watchStateDesc?.endDatetime) {
                              setError('endDatetime', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }
                            setValueTab('1')
                          }
                        }}
                      >
                        Save as Draft
                      </Button>
                    )}
                    <Button
                      size='medium'
                      color='primary'
                      type='submit'
                      startIcon={<Save />}
                      variant='contained'
                      onClick={() => {
                        clearErrors()
                        if (
                          !watchStateDesc?.eventName ||
                          !imgUrl ||
                          // /<p><\/p>/g.test(description.htmlValue) ||
                          !watchStateDesc?.locationName ||
                          !watchStateDesc?.longitude ||
                          !watchStateDesc?.latitude ||
                          !watchStateDesc?.startDatetime ||
                          !watchStateDesc?.endDatetime
                        ) {
                          if (!watchStateDesc?.eventName) {
                            setError('eventName', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!imgUrl) {
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'error',
                                msg: 'Image Required'
                              })
                            )
                          }

                          // if (/<p><\/p>/g.test(description.htmlValue)) {
                          //   dispatch(
                          //     Utils.utilActions.UtilsShowAlert({
                          //       type: 'error',
                          //       msg: 'Description Required'
                          //     })
                          //   )
                          // }

                          if (!watchStateDesc?.locationName) {
                            setError('locationName', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!watchStateDesc?.longitude) {
                            setError('longitude', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!watchStateDesc?.latitude) {
                            setError('latitude', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!watchStateDesc?.startDatetime) {
                            setError('startDatetime', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!watchStateDesc?.endDatetime) {
                            setError('endDatetime', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }
                          setValueTab('1')
                        } else {
                          setIsNextButtonLanding(true)
                        }
                      }}
                      disabled={mutationLanding?.isLoading}
                    >
                      {status === 'DRAFT' ? 'Next' : 'Save'}
                    </Button>
                  </Box>
                )}
              </Box>
            </form>
          </CardContent>
        </Card>
      </>
    )
  }, [
    handleSubmitLanding,
    onSubmitLanding,
    watchStateDesc?.eventName,
    watchStateDesc?.startDatetime,
    watchStateDesc?.endDatetime,
    watchStateDesc?.locationName,
    watchStateDesc?.longitude,
    watchStateDesc?.latitude,
    ability,
    router,
    isLandingPage,
    mutationUpdate?.isLoading,
    status,
    mutationLanding?.isLoading,
    clearErrors,
    imgUrl,
    // description.htmlValue,
    setError,
    dispatch
  ])

  const RenderTicket = useMemo(() => {
    return (
      <>
        <Card>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={5}>
                <Grid item xs={12} sm={2}>
                  <Typography variant='body1'>Event Name</Typography>
                </Grid>
                <Grid item xs={12} sm={0.25}>
                  <Typography variant='body1'>:</Typography>
                </Grid>
                <Grid item xs={12} sm={8.75}>
                  <Typography variant='body1'>{watchStateDesc?.eventName ? watchStateDesc?.eventName : '-'}</Typography>
                </Grid>
                <Grid item xs={12} sm={2}>
                  <Typography variant='body1'>Periode</Typography>
                </Grid>
                <Grid item xs={12} sm={0.25}>
                  <Typography variant='body1'>:</Typography>
                </Grid>
                <Grid item xs={12} sm={8.75}>
                  <Typography variant='body1'>
                    {watchStateDesc?.startDatetime ? moment(watchStateDesc?.startDatetime).format('DD/MM/YYYY') : ''} -{' '}
                    {watchStateDesc?.endDatetime ? moment(watchStateDesc?.endDatetime).format('DD/MM/YYYY') : ''}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant='body1'></Typography>
                </Grid>
              </Grid>
              <Box sx={{ mb: 5 }} />
              <MaterialReactTable
                columns={columns(
                  onClickTicketDetail,
                  onClickOpenModalDelete,
                  ability?.can('MANAGE', '/' + router.pathname.split('/')[1])
                )}
                data={eventId ? data?.data || [] : []} //data is undefined on first render
                enableRowNumbers
                rowNumberMode='static'
                initialState={{
                  showColumnFilters: false,
                  density: 'compact'
                }}
                manualPagination
                manualSorting
                enableStickyHeader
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
                  isError
                    ? {
                        color: 'error',
                        children: 'Error loading data'
                      }
                    : undefined
                }
                renderTopToolbarCustomActions={renderToolbar}
                enableHiding={false}
                enableFilters={false}
                enableDensityToggle={false}
                enableFullScreenToggle={false}
                onGlobalFilterChange={handleChangeSearch}
                onPaginationChange={handleChangePagination}
                positionToolbarAlertBanner='bottom'
                rowCount={eventId ? data?.total : 0 ?? 0}
                state={{
                  globalFilter,
                  isLoading,
                  pagination,
                  showAlertBanner: isError,
                  showProgressBars: isFetching
                }}
                muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
              />
              <Box
                sx={{
                  display: 'flex',
                  width: '100%',
                  gap: 3,
                  justifyContent: 'space-between',
                  mt: '26px'
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    gap: 3
                  }}
                >
                  <Button
                    size='medium'
                    color='secondary'
                    variant='outlined'
                    disabled={mutationUpdate?.isLoading}
                    onClick={() => {
                      router.push(`/ticket`)
                    }}
                  >
                    Cancel
                  </Button>
                </Box>
                {ability?.can('MANAGE', '/' + router.pathname.split('/')[1]) && (
                  <Box
                    sx={{
                      display: 'flex',
                      gap: 3,
                      justifyContent: 'space-between'
                    }}
                  >
                    {status === 'DRAFT' && (
                      <Button
                        size='medium'
                        color='primary'
                        variant='contained'
                        startIcon={<Save />}
                        onClick={() => {
                          setIsStatusDesc('DRAFT')
                          clearErrors()
                          if (
                            !watchStateDesc?.eventName ||
                            !imgUrl ||
                            // /<p><\/p>/g.test(description.htmlValue) ||
                            !watchStateDesc?.locationName ||
                            !watchStateDesc?.longitude ||
                            !watchStateDesc?.latitude ||
                            !watchStateDesc?.startDatetime ||
                            !watchStateDesc?.endDatetime
                          ) {
                            if (!watchStateDesc?.eventName) {
                              setError('eventName', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!imgUrl) {
                              dispatch(
                                Utils.utilActions.UtilsShowAlert({
                                  type: 'error',
                                  msg: 'Image Required'
                                })
                              )
                            }

                            // if (/<p><\/p>/g.test(description.htmlValue)) {
                            //   dispatch(
                            //     Utils.utilActions.UtilsShowAlert({
                            //       type: 'error',
                            //       msg: 'Description Required'
                            //     })
                            //   )
                            // }

                            if (!watchStateDesc?.locationName) {
                              setError('locationName', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!watchStateDesc?.longitude) {
                              setError('longitude', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!watchStateDesc?.latitude) {
                              setError('latitude', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!watchStateDesc?.startDatetime) {
                              setError('startDatetime', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }

                            if (!watchStateDesc?.endDatetime) {
                              setError('endDatetime', {
                                type: 'manual',
                                message: 'This is required'
                              })
                            }
                            setValueTab('1')
                          }
                        }}
                        type='submit'
                        disabled={mutationUpdate?.isLoading}
                      >
                        Save as Draft
                      </Button>
                    )}
                    <Button
                      size='medium'
                      color='primary'
                      variant='contained'
                      onClick={() => {
                        setIsStatusDesc('ACTIVE')
                        clearErrors()

                        if (
                          !watchStateDesc?.eventName ||
                          !imgUrl ||
                          // /<p><\/p>/g.test(description.htmlValue) ||
                          !watchStateDesc?.locationName ||
                          !watchStateDesc?.longitude ||
                          !watchStateDesc?.latitude ||
                          !watchStateDesc?.startDatetime ||
                          !watchStateDesc?.endDatetime
                        ) {
                          if (!watchStateDesc?.eventName) {
                            setError('eventName', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!imgUrl) {
                            dispatch(
                              Utils.utilActions.UtilsShowAlert({
                                type: 'error',
                                msg: 'Image Required'
                              })
                            )
                          }

                          // if (/<p><\/p>/g.test(description.htmlValue)) {
                          //   dispatch(
                          //     Utils.utilActions.UtilsShowAlert({
                          //       type: 'error',
                          //       msg: 'Description Required'
                          //     })
                          //   )
                          // }

                          if (!watchStateDesc?.locationName) {
                            setError('locationName', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!watchStateDesc?.longitude) {
                            setError('longitude', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!watchStateDesc?.latitude) {
                            setError('latitude', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!watchStateDesc?.startDatetime) {
                            setError('startDatetime', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }

                          if (!watchStateDesc?.endDatetime) {
                            setError('endDatetime', {
                              type: 'manual',
                              message: 'This is required'
                            })
                          }
                          setValueTab('1')
                        }
                      }}
                      type='submit'
                      disabled={mutationUpdate?.isLoading}
                    >
                      {status === 'DRAFT' ? 'Create' : 'Save'}
                    </Button>
                  </Box>
                )}
              </Box>
            </form>
          </CardContent>
        </Card>
        {status !== 'DRAFT' && (
          <Card sx={{ mt: 5 }}>
            <CardHeader title='Ticket History' />
            <MaterialReactTable
              columns={columnsHistory}
              data={onSearch ? dataHistory?.data || [] : []} //data is undefined on first render
              enableRowNumbers
              rowNumberMode='static'
              initialState={{
                showColumnFilters: false,
                density: 'compact'
              }}
              manualPagination
              manualFiltering
              enableStickyHeader
              manualSorting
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
                isErrorHistory
                  ? {
                      color: 'error',
                      children: 'Error loading data'
                    }
                  : undefined
              }
              onGlobalFilterChange={handleChangeSearchHistory}
              onPaginationChange={handleChangePaginationHistory}
              onColumnFiltersChange={handleChangeColumnFilter}
              renderTopToolbarCustomActions={renderToolbarHistory}
              positionToolbarAlertBanner='bottom'
              enableHiding={false}
              enableDensityToggle={false}
              enableFullScreenToggle={false}
              enableGlobalFilter={false}
              rowCount={onSearch ? dataHistory?.total : 0 ?? 0}
              state={{
                columnFilters,
                globalFilter: globalFilterHistory,
                isLoading: onSearch ? isLoadingHistory : false,
                pagination: paginationHistory,
                showAlertBanner: onSearch ? isErrorHistory : false,
                showProgressBars: onSearch ? isFetchingHistory : false
              }}
              muiTableContainerProps={{ sx: { maxHeight: '600px' } }}
            />
          </Card>
        )}
      </>
    )
  }, [
    handleSubmit,
    onSubmit,
    watchStateDesc?.eventName,
    watchStateDesc?.startDatetime,
    watchStateDesc?.endDatetime,
    watchStateDesc?.locationName,
    watchStateDesc?.longitude,
    watchStateDesc?.latitude,
    onClickTicketDetail,
    onClickOpenModalDelete,
    ability,
    router,
    eventId,
    data?.data,
    data?.total,
    isError,
    renderToolbar,
    handleChangeSearch,
    handleChangePagination,
    globalFilter,
    isLoading,
    pagination,
    isFetching,
    mutationUpdate?.isLoading,
    status,
    onSearch,
    dataHistory?.data,
    dataHistory?.total,
    isErrorHistory,
    handleChangeSearchHistory,
    handleChangePaginationHistory,
    handleChangeColumnFilter,
    renderToolbarHistory,
    columnFilters,
    globalFilterHistory,
    isLoadingHistory,
    paginationHistory,
    isFetchingHistory,
    clearErrors,
    imgUrl,
    // description.htmlValue,
    setError,
    dispatch
  ])

  const RenderTopContent = useMemo(() => {
    return (
      <>
        <Breadcrumbs separator='›' aria-label='breadcrumb'>
          <Link underline='hover' color='inherit' href='/en'>
            Home
          </Link>
          <Link underline='hover' color='inherit' href='/en/ticket'>
            Event
          </Link>
          <Typography color='text.primary'>View Event</Typography>
        </Breadcrumbs>
        <TabContext value={value}>
          <TabList variant='scrollable' onChange={handleChange} aria-label='forced scroll tabs example'>
            <Tab value='1' label='Description' />
            <Tab value='2' label='Landing' />
            <Tab value='3' label='Ticket' />
          </TabList>
          <TabPanel value='1'>
            <Typography>{RenderDescription}</Typography>
          </TabPanel>
          <TabPanel value='2'>
            <Typography>{RenderLanding}</Typography>
          </TabPanel>
          <TabPanel value='3'>
            <Typography>{RenderTicket}</Typography>
          </TabPanel>
        </TabContext>
      </>
    )
  }, [value, RenderDescription, RenderLanding, RenderTicket])

  const RenderMain = useMemo(() => {
    return (
      <>
        {RenderTopContent}
        <ModalDelete
          isModalDeleteOpen={isModalDeleteOpen}
          toggleModalDelete={toggleModalDelete}
          handleDeleteData={handleDeleteData}
        />
        <ModalUpdate
          isModalDeleteOpen={isModalCreateOpen}
          toggleModalDelete={toggleModalCreate}
          handleDeleteData={handleCreateData}
        />
      </>
    )
  }, [
    RenderTopContent,
    handleCreateData,
    handleDeleteData,
    isModalCreateOpen,
    isModalDeleteOpen,
    toggleModalCreate,
    toggleModalDelete
  ])
  return RenderMain
}

export default MainDetail
