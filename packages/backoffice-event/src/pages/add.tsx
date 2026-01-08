import React, { useMemo, useCallback, useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import {
  Typography,
  Breadcrumbs,
  Grid,
  Card,
  CardHeader,
  CardContent,
  TextField,
  Autocomplete,
  DialogActions,
  Button,
  Box,
  FormHelperText,
  IconButton,
  FormControlLabel,
  Checkbox,
  Dialog,
  DialogContent
} from '@mui/material'
import { Close, FileUpload, Image as ImageFile, NavigateNext, Upload, AddCircle } from '@mui/icons-material'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import { useForm } from 'react-hook-form'
import { get, isEmpty } from 'lodash'
import { useAppDispatch } from 'backoffice/src/hooks/useStore'
import * as Utils from '@backoffice/utils'
import {
  IListOutlet,
  IListToken,
  IPropsAddEvent,
  IPropsListArea,
  IPropsListOutlet,
  IPropsListQds,
  IPropsModalWithIndex
} from 'src/types'
import { useAddEvent, useGetListOutlet, useGetListToken, useGetListTokenFooma } from 'src/hooks'
import columnsArea from 'src/components/ColumnArea'
import { ModalKeepEditing } from 'src/components'
import columnsQds from 'src/components/ColumnQds'
import { checkEventQueueDisplay } from 'src/service'
import ModalUpload from 'src/components/ModalUpload'
const breadcrumbs = [
  <Link key='1' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Home</Typography>
  </Link>,
  <Link key='2' passHref href='/' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Brand & Outlet</Typography>
  </Link>,
  <Link key='3' passHref href='/event' color='error'>
    <Typography sx={{ cursor: 'pointer' }}>Event Area</Typography>
  </Link>,
  <Typography key='4' fontWeight='600'>
    Add Event Area
  </Typography>
]

export function AddEvent() {
  //State
  const router = useRouter()
  const dispatch = useAppDispatch()
  const mutationAddEvent = useAddEvent()
  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)
  const [openModalUpload, setOpenModalUpload] = useState<IPropsModalWithIndex>({
    isOpen: false,
    index: 0
  })
  const [openPreviewImage, setOpenPreviewImage] = useState<IPropsModalWithIndex>({
    isOpen: false,
    index: 0
  })
  const [listAreaState, setListAreaState] = useState<IPropsListArea[]>([
    {
      areaName: '',
      areaTitle: '',
      areaCode: '',
      sequence: 0,
      outletIds: [],
      isShownInFooma: false,
      imgUrl: ''
    }
  ])

  const [listQdsState, setListQdsState] = useState<IPropsListQds[]>([])

  //Query
  const { data: listByOutlet } = useGetListOutlet({
    globalFilterOutlet: '',
    paginationOutlet: {
      pageIndex: 0,
      pageSize: 1000
    }
  })

  const { data: listByToken } = useGetListToken({
    globalFilterToken: ''
  })

  const { data: listByTokenFooma } = useGetListTokenFooma()

  const {
    handleSubmit,
    setValue,
    watch,
    reset,
    getValues,
    register,
    formState: { errors },
    setError
  } = useForm<IPropsAddEvent>({
    defaultValues: {
      eventName: '',
      tokenId: '',
      tokenName: '',
      tokenCode: '',
      tokenConversionRate: 0,
      listArea: [
        {
          areaName: '',
          areaTitle: '',
          areaCode: '',
          sequence: 0,
          outletIds: [],
          isShownInFooma: false,
          imgUrl: ''
        }
      ],
      listQueueDisplay: [
        {
          queueDisplayCode: '',
          sequence: 0,
          listOutlet: []
        }
      ]
    }
  })

  const watchState = watch()

  const mapOption = (data: any) => {
    let tempOption: any = []

    tempOption = {
      id: data,
      name: data
    }

    return tempOption
  }

  //Functional
  const onSubmit = useCallback(
    async (val: IPropsAddEvent) => {
      const isCheckQueueDisplay = await checkEventQueueDisplay({
        listQueueDisplayCode: listQdsState.map(value => value.queueDisplayCode)
      })
      const listQueueDisplayCodeExist: string[] = isCheckQueueDisplay?.data?.data?.listQueueDisplayCodeExist
      if (listQueueDisplayCodeExist?.length > 0) {
        listQdsState.forEach((code, index) => {
          if (
            listQueueDisplayCodeExist.filter(value => value.toLowerCase() === code.queueDisplayCode.toLowerCase())
              .length > 0
          ) {
            setError(`listQueueDisplay.${index}.queueDisplayCode`, {
              type: 'manual',
              message: 'Code must be unique'
            })
          }
        })
      } else {
        let tempListEvent: {
          areaName: string
          areaTitle: string
          areaCode: string
          sequence: number
          outletIds: number[]
          isShownInFooma: boolean
          imgUrl: string
        }[] = []

        let tempListQds: {
          queueDisplayCode: string
          queueDisplayName: string
          sequence: number
          listOutlet: IPropsListOutlet[]
        }[] = []

        listAreaState.forEach((area: IPropsListArea, index: number) => {
          tempListEvent.push({
            areaName: area.areaName,
            areaTitle: area.areaTitle,
            areaCode: area.areaCode,
            sequence: index + 1,
            outletIds: area.outletIds,
            isShownInFooma: area.isShownInFooma,
            imgUrl: area.imgUrl
          })
        })

        listQdsState.forEach((qds: IPropsListQds, index: number) => {
          tempListQds.push({
            queueDisplayCode: qds.queueDisplayCode,
            sequence: index + 1,
            listOutlet: qds.listOutlet,
            queueDisplayName: qds.queueDisplayName
          })
        })

        try {
          mutationAddEvent.mutate(
            {
              eventId: val.eventId,
              eventName: val.eventName,
              tokenId: val.tokenId,
              tokenName: val.tokenName,
              tokenCode: val.tokenCode,
              tokenConversionRate: val.tokenConversionRate,
              listArea: tempListEvent,
              listQueueDisplay: tempListQds
            },
            {
              onSuccess(data) {
                if (data) {
                  //set notif success and middleware listen this event
                  dispatch(
                    Utils.utilActions.UtilsShowAlert({
                      type: 'success',
                      msg: 'Success Add Event Area'
                    })
                  )
                  router.push(`/event`)
                }
              },
              onError(_err) {}
            }
          )
        } catch (err) {}
      }
    },
    [dispatch, listAreaState, listQdsState, mutationAddEvent, router, setError]
  )

  const handleAddRow = useCallback(() => {
    setListAreaState(prev => [
      ...prev,
      {
        areaName: '',
        areaTitle: '',
        areaCode: '',
        sequence: 0,
        outletIds: [],
        isShownInFooma: false,
        imgUrl: ''
      }
    ])
  }, [])

  const handleAddRowQds = useCallback(() => {
    setListQdsState(prev => [
      ...prev,
      {
        queueDisplayCode: '',
        queueDisplayName: '',
        sequence: 0,
        listOutlet: []
      }
    ])
  }, [])

  const cancelEditing = useCallback(() => {
    reset({
      eventName: '',
      tokenId: '',
      tokenName: '',
      listArea: [
        {
          areaName: '',
          areaTitle: '',
          areaCode: '',
          sequence: 0,
          outletIds: []
        }
      ]
    })
    router.push(`/event`)
  }, [reset, router])

  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const handleRemoveRow = useCallback(
    (data: IPropsListArea, index: number) => {
      const updatedItems = listAreaState.filter((item, i) => i !== index)
      if (updatedItems.length > 0) {
        setListAreaState(updatedItems)
        setValue('listArea', updatedItems)
        getValues()
      }
    },
    [getValues, listAreaState, setValue, setListAreaState]
  )

  const handleRemoveRowQds = useCallback(
    (data: IPropsListQds, index: number) => {
      const updatedItems = listQdsState.filter((item, i) => i !== index)
      setListQdsState(updatedItems)
      setValue('listQueueDisplay', updatedItems)
      getValues()
    },
    [getValues, listQdsState, setValue, setListQdsState]
  )

  const inputAreaTitle = useCallback(
    (_idAreaTitle: number) => {
      return (
        <Grid item xs={2.5}>
          <TextField
            className='form-control'
            label='Area Title'
            placeholder='Enter Area Title'
            size='small'
            color='primary'
            InputLabelProps={{ shrink: true }}
            fullWidth
            {...register(`listArea.${_idAreaTitle}.areaTitle`, { required: 'This is required' })}
            error={get(errors, `listArea.${_idAreaTitle}.areaTitle`, '') !== ''}
            value={listAreaState[_idAreaTitle].areaTitle ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...listAreaState]
              temp[_idAreaTitle].areaTitle = val.target.value
              setListAreaState(temp)
            }}
          />
          {errors?.listArea && errors?.listArea[_idAreaTitle]?.areaTitle && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listArea && errors?.listArea[_idAreaTitle]?.areaTitle?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, listAreaState, register]
  )

  const inputAreaName = useCallback(
    (_idAreaName: number) => {
      return (
        <Grid item xs={2.5}>
          <TextField
            className='form-control'
            label='Area Name'
            placeholder='Enter Area Name'
            size='small'
            color='primary'
            InputLabelProps={{ shrink: true }}
            fullWidth
            {...register(`listArea.${_idAreaName}.areaName`, { required: 'This is required' })}
            error={get(errors, `listArea.${_idAreaName}.areaName`, '') !== ''}
            value={listAreaState[_idAreaName].areaName ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...listAreaState]
              temp[_idAreaName].areaName = val.target.value
              setListAreaState(temp)
            }}
          />
          {errors?.listArea && errors?.listArea[_idAreaName]?.areaName && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listArea && errors?.listArea[_idAreaName]?.areaName?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, listAreaState, register]
  )

  const inputAreaCode = useCallback(
    (_idAreaCode: number) => {
      return (
        <Grid item xs={2.5}>
          <TextField
            className='form-control'
            label='Area Code'
            placeholder='Enter Area Code'
            size='small'
            color='primary'
            InputLabelProps={{ shrink: true }}
            fullWidth
            {...register(`listArea.${_idAreaCode}.areaCode`, {
              required: 'This is required',
              validate: {
                unique: (value: string) => {
                  const existingAreaCodes = listAreaState.map(area => area.areaCode.toLowerCase())
                  const isDuplicate = existingAreaCodes.filter(code => code === value.toLowerCase()).length > 1
                  return !isDuplicate || 'Code must be unique'
                }
              }
            })}
            error={get(errors, `listArea.${_idAreaCode}.areaCode`, '') !== ''}
            value={listAreaState[_idAreaCode].areaCode ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...listAreaState]
              temp[_idAreaCode].areaCode = val.target.value
              setListAreaState(temp)
            }}
          />
          {errors?.listArea && errors?.listArea[_idAreaCode]?.areaCode && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listArea && errors?.listArea[_idAreaCode]?.areaCode?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, listAreaState, register]
  )

  const inputQdsCode = useCallback(
    (_idAreaCode: number) => {
      return (
        <Grid item xs={2.5}>
          <TextField
            className='form-control'
            label='QDS Code'
            placeholder='Enter QDS Code'
            size='small'
            color='primary'
            InputLabelProps={{ shrink: true }}
            fullWidth
            {...register(`listQueueDisplay.${_idAreaCode}.queueDisplayCode`, {
              required: 'This is required',
              validate: {
                unique: (value: string) => {
                  const existingAreaCodes = listQdsState.map(area => area.queueDisplayCode.toLowerCase())
                  const isDuplicate = existingAreaCodes.filter(code => code === value.toLowerCase()).length > 1
                  return !isDuplicate || 'Code must be unique'
                }
              },
              pattern: /^[^\s]*$/
            })}
            error={get(errors, `listQueueDisplay.${_idAreaCode}.queueDisplayCode`, '') !== ''}
            value={listQdsState[_idAreaCode].queueDisplayCode ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...listQdsState]
              temp[_idAreaCode].queueDisplayCode = val.target.value
              setListQdsState(temp)
            }}
          />
          {errors?.listQueueDisplay && errors?.listQueueDisplay[_idAreaCode]?.queueDisplayCode && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listQueueDisplay[_idAreaCode]?.queueDisplayCode?.type === 'pattern'
                ? 'Character space is not allowed'
                : errors?.listQueueDisplay[_idAreaCode]?.queueDisplayCode?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, listQdsState, register]
  )

  const inputQdsName = useCallback(
    (_idQdsName: number) => {
      return (
        <Grid item xs={2.5}>
          <TextField
            className='form-control'
            label='QDS Name'
            placeholder='Enter QDS Name'
            size='small'
            color='primary'
            InputLabelProps={{ shrink: true }}
            fullWidth
            {...register(`listQueueDisplay.${_idQdsName}.queueDisplayName`, { required: 'This is required' })}
            error={get(errors, `listQueueDisplay.${_idQdsName}.queueDisplayName`, '') !== ''}
            value={listQdsState[_idQdsName].queueDisplayName ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...listQdsState]
              temp[_idQdsName].queueDisplayName = val.target.value
              setListQdsState(temp)
            }}
          />
          {errors?.listQueueDisplay && errors?.listQueueDisplay[_idQdsName]?.queueDisplayName && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listQueueDisplay && errors?.listQueueDisplay[_idQdsName]?.queueDisplayName?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, listQdsState, register]
  )

  const filterListOutlet = useCallback(() => {
    let newListAreaState: number[] = []
    listAreaState.forEach(e => {
      newListAreaState = [...newListAreaState, ...e.outletIds]
    })
    if (!isEmpty(listByOutlet?.data?.data)) {
      return listByOutlet?.data?.data?.filter((val: IPropsListArea) => !newListAreaState.some(e => e === val.outletId))
    }
  }, [listAreaState, listByOutlet?.data?.data])

  const filterListOutletQds = useCallback(() => {
    let newListQdsState: number[] = []
    listQdsState.forEach(e => {
      const dataOutlet = e.listOutlet.map(value => value.outletId)
      newListQdsState = [...newListQdsState, ...dataOutlet]
    })
    if (!isEmpty(listByOutlet?.data?.data)) {
      return listByOutlet?.data?.data?.filter((val: IPropsListArea) => !newListQdsState.some(e => e === val.outletId))
    }
  }, [listQdsState, listByOutlet?.data?.data])

  const selectOutlet = useCallback(
    (_idOutlet: number) => {
      const selectedOutletId = listAreaState[_idOutlet]?.outletIds ?? []

      const handleSelectOutlet = (event: React.ChangeEvent<{}>, newValue: IListOutlet[] | null) => {
        const selectedOutletIds = newValue ? newValue.map(item => item.outletId) : []
        const updatedListAreaState = listAreaState.map((area, index) => {
          if (index === _idOutlet) {
            return { ...area, outletIds: selectedOutletIds }
          }
          return area
        })
        setListAreaState(updatedListAreaState)
      }

      return (
        <Grid item xs={6}>
          <Autocomplete
            id='combo-box-demo'
            fullWidth
            multiple
            size='small'
            limitTags={2}
            options={filterListOutlet() || []}
            getOptionLabel={(option: IListOutlet) => option.outletName}
            renderOption={(props, option) => (
              <li {...props} key={option.outletId}>
                {option.outletName}
              </li>
            )}
            renderInput={params => (
              <TextField
                {...params}
                className='form-control'
                label='Select Outlet'
                placeholder='Choose Outlet'
                color='primary'
                {...register(`listArea.${_idOutlet}.outletIds`, {
                  required: selectedOutletId.length === 0 ? 'This is required' : false
                })}
                error={!!errors?.listArea?.[_idOutlet]?.outletIds}
                helperText={errors?.listArea?.[_idOutlet]?.outletIds?.message}
                name={`listArea.${_idOutlet}.outletIds`}
              />
            )}
            value={listByOutlet?.data?.data?.filter((outlet: IListOutlet) =>
              selectedOutletId.includes(outlet.outletId)
            )}
            onChange={handleSelectOutlet}
          />
        </Grid>
      )
    },
    [errors?.listArea, filterListOutlet, listAreaState, listByOutlet?.data?.data, register]
  )

  const selectOutletQds = useCallback(
    (_idOutlet: number) => {
      const selectedOutletId = listQdsState[_idOutlet]?.listOutlet ?? []
      const selectedOutletIdValue = listQdsState[_idOutlet]?.listOutlet?.map(val => val.outletId) ?? []

      let required: boolean | string = false
      if (selectedOutletId.length === 0) {
        required = 'This is required'
      } else if (selectedOutletId.length > 4) {
        required = 'Max 4 Outlet'
      }

      const handleSelectOutlet = (event: React.ChangeEvent<{}>, newValue: IListOutlet[] | null) => {
        const selectedOutletIds = newValue ? newValue.map(item => item.outletId) : []
        const updatedListQdsState = listQdsState.map((area, index) => {
          if (index === _idOutlet) {
            return {
              ...area,
              listOutlet: selectedOutletIds.map((value, index) => {
                return {
                  sequence: index + 1,
                  outletId: value
                }
              })
            }
          }
          return area
        })
        setListQdsState(updatedListQdsState)
      }

      return (
        <Grid item xs={6}>
          <Autocomplete
            id='combo-box-demo'
            fullWidth
            multiple
            size='small'
            limitTags={2}
            options={filterListOutletQds() || []}
            getOptionLabel={(option: IListOutlet) => option.outletName}
            renderOption={(props, option) => (
              <li {...props} key={option.outletId}>
                {option.outletName}
              </li>
            )}
            renderInput={params => (
              <TextField
                {...params}
                className='form-control'
                label='Select Outlet'
                placeholder='Choose Outlet'
                color='primary'
                {...register(`listQueueDisplay.${_idOutlet}.listOutlet`, {
                  required: required
                })}
                error={!!errors?.listQueueDisplay?.[_idOutlet]?.listOutlet}
                helperText={errors?.listQueueDisplay?.[_idOutlet]?.listOutlet?.message}
                name={`listQds.${_idOutlet}.listOutlet`}
              />
            )}
            value={
              listByOutlet?.data?.data &&
              selectedOutletIdValue.map(value => {
                const listOutlet = listByOutlet?.data?.data.filter((outlet: IListOutlet) => outlet.outletId === value)
                return listOutlet[0]
              })
            }
            onChange={handleSelectOutlet}
          />
        </Grid>
      )
    },
    [errors?.listQueueDisplay, filterListOutletQds, listQdsState, listByOutlet?.data?.data, register]
  )

  const checkedFooma = useCallback(
    (_idCheckFooma: number) => {
      return (
        <Grid item xs={2.5}>
          <FormControlLabel
            control={
              <Checkbox
                onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
                  const temp = [...listAreaState]
                  temp[_idCheckFooma].isShownInFooma = val.target.checked
                  setListAreaState(temp)
                }}
                checked={listAreaState[_idCheckFooma].isShownInFooma ?? false}
              />
            }
            label='Fooma'
          />
        </Grid>
      )
    },
    [listAreaState]
  )

  const toggleModalUpload = useCallback(
    (index?: number) => {
      setOpenModalUpload({
        isOpen: !openModalUpload.isOpen,
        index: index ?? 0
      })
    },
    [openModalUpload]
  )

  const uploadAreaImage = useCallback(
    (_idAreaImage: number) => {
      const splitImageName = listAreaState[_idAreaImage]?.imgUrl?.split('/')
      const imageName = splitImageName[splitImageName?.length - 1]
      return (
        <Grid item xs={2.5}>
          {listAreaState[_idAreaImage].imgUrl ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <Button
                variant='text'
                startIcon={<ImageFile />}
                sx={{ padding: 0 }}
                onClick={() => setOpenPreviewImage({ isOpen: true, index: _idAreaImage })}
              >
                {imageName}
              </Button>
              <IconButton sx={{ padding: 0 }} onClick={() => toggleModalUpload(_idAreaImage)}>
                <Upload />
              </IconButton>
              <IconButton
                sx={{ padding: 0 }}
                onClick={() => {
                  const temp = [...listAreaState]
                  temp[_idAreaImage].imgUrl = ''
                  setListAreaState(temp)
                }}
              >
                <Close />
              </IconButton>
            </div>
          ) : (
            <Button
              variant='text'
              sx={{ color: '#666CFF !important' }}
              startIcon={<FileUpload color='primary' />}
              onClick={() => toggleModalUpload(_idAreaImage)}
            >
              Upload
            </Button>
          )}
        </Grid>
      )
    },
    [listAreaState, toggleModalUpload]
  )

  //Component Render
  const renderArea = useMemo(() => {
    return (
      <Card elevation={0}>
        <Card>
          <Grid container alignItems='center'>
            <Grid item xs={6}>
              <CardHeader title='Area' />
            </Grid>
            <Grid item xs={6}>
              <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'flex-end' }}>
                <Box className='demo-space-x'>
                  <Button size='large' variant='contained' startIcon={<AddCircle />} onClick={handleAddRow}>
                    Add Area
                  </Button>
                </Box>
              </DialogActions>
            </Grid>
          </Grid>
        </Card>
        <CardContent>
          <MaterialReactTable
            columns={columnsArea(
              inputAreaTitle,
              inputAreaName,
              inputAreaCode,
              selectOutlet,
              checkedFooma,
              uploadAreaImage,
              handleRemoveRow,
              listAreaState
            )}
            data={listAreaState ?? []}
            enableRowOrdering
            enablePagination={false}
            enableTopToolbar={false}
            enableBottomToolbar={false}
            enableFilters={false}
            enableDensityToggle={false}
            enableHiding={false}
            enableFullScreenToggle={false}
            enableSorting={false}
            enableColumnActions={false}
            muiTableBodyRowDragHandleProps={({ table }) => ({
              onDragEnd: () => {
                const { draggingRow, hoveredRow } = table.getState()
                if (hoveredRow && draggingRow) {
                  listAreaState.splice(
                    (hoveredRow as MRT_Row<IPropsListArea>).index,
                    0,
                    listAreaState.splice(draggingRow.index, 1)[0]
                  )
                  setValue('listArea', [...listAreaState])
                  setListAreaState([...listAreaState])
                }
              }
            })}
          />
        </CardContent>
      </Card>
    )
  }, [
    checkedFooma,
    handleAddRow,
    handleRemoveRow,
    inputAreaCode,
    inputAreaName,
    inputAreaTitle,
    listAreaState,
    selectOutlet,
    setValue,
    uploadAreaImage
  ])

  const renderQds = useMemo(() => {
    return (
      <Card elevation={0}>
        <Card>
          <Grid container alignItems='center'>
            <Grid item xs={6}>
              <CardHeader title='QDS' />
            </Grid>
            <Grid item xs={6}>
              <DialogActions sx={{ pt: 0, display: 'flex', justifyContent: 'flex-end' }}>
                <Box className='demo-space-x'>
                  <Button size='large' variant='contained' startIcon={<AddCircle />} onClick={handleAddRowQds}>
                    Add QDS
                  </Button>
                </Box>
              </DialogActions>
            </Grid>
          </Grid>
        </Card>
        <CardContent>
          <MaterialReactTable
            columns={columnsQds(inputQdsCode, inputQdsName, selectOutletQds, handleRemoveRowQds)}
            data={listQdsState ?? []}
            enableRowOrdering
            enablePagination={false}
            enableTopToolbar={false}
            enableBottomToolbar={false}
            enableFilters={false}
            enableDensityToggle={false}
            enableHiding={false}
            enableFullScreenToggle={false}
            enableSorting={false}
            enableColumnActions={false}
            muiTableBodyRowDragHandleProps={({ table }) => ({
              onDragEnd: () => {
                const { draggingRow, hoveredRow } = table.getState()
                if (hoveredRow && draggingRow) {
                  listQdsState.splice(
                    (hoveredRow as MRT_Row<IPropsListArea>).index,
                    0,
                    listQdsState.splice(draggingRow.index, 1)[0]
                  )
                  setValue('listQueueDisplay', [...listQdsState])
                  setListQdsState([...listQdsState])
                }
              }
            })}
          />
        </CardContent>
      </Card>
    )
  }, [handleAddRowQds, handleRemoveRowQds, inputQdsCode, inputQdsName, listQdsState, selectOutletQds, setValue])

  //Effect
  useEffect(() => {
    setValue('listArea', listAreaState)
  }, [listAreaState, setValue])

  const renderModalPreview = useMemo(() => {
    return (
      <Dialog
        open={openPreviewImage.isOpen}
        onClose={() => setOpenPreviewImage({ isOpen: false, index: 0 })}
        fullWidth
        maxWidth='md'
      >
        <DialogContent>
          <div style={{ display: 'flex', justifyContent: 'end' }}>
            <IconButton onClick={() => setOpenPreviewImage({ isOpen: false, index: 0 })}>
              <Close />
            </IconButton>
          </div>
          <div
            className='file-details'
            style={{
              width: '100%',
              border: '1px solid #CED4DA',
              padding: 6,
              borderRadius: 10,
              textAlign: 'center',
              overflow: 'hidden'
            }}
          >
            <div>
              <div className='file-preview'>
                {listAreaState[openPreviewImage.index] && (
                  <img
                    width={'100%'}
                    height={500}
                    style={{ objectFit: 'contain' }}
                    alt={listAreaState[openPreviewImage.index].imgUrl}
                    src={listAreaState[openPreviewImage.index].imgUrl}
                  />
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }, [listAreaState, openPreviewImage.index, openPreviewImage.isOpen])

  const RenderMain = useMemo(() => {
    return (
      <>
        <ModalUpload
          isOpen={openModalUpload.isOpen}
          index={openModalUpload.index}
          onClose={() => toggleModalUpload()}
          setLinkImage={(data, index) => {
            const temp = [...listAreaState]
            temp[index].imgUrl = data
            setListAreaState(temp)
          }}
        />
        {renderModalPreview}
        <Breadcrumbs separator={<NavigateNext fontSize='small' />} aria-label='breadcrumb'>
          {breadcrumbs}
        </Breadcrumbs>
        <Grid marginTop={10}>
          <Card>
            <CardHeader title='Add Event Area' />
            <CardContent>
              <Grid container spacing={5}>
                <Grid item xs={6}>
                  <Autocomplete
                    disablePortal
                    freeSolo
                    id='combo-box-demo'
                    options={listByTokenFooma?.data || []}
                    getOptionLabel={(options: any) => options.eventName}
                    fullWidth
                    renderInput={params => (
                      <TextField
                        {...params}
                        {...register('eventName', { required: 'This is required.' })}
                        className='form-control'
                        label='Event Name'
                        placeholder='Choose Event Name'
                        id='outlined-search'
                        color='error'
                        error={get(errors, 'eventName.message', '') !== ''}
                        helperText={get(errors, 'eventName.message', undefined)}
                      />
                    )}
                    onChange={(event, newValue) => {
                      if (newValue) {
                        setValue('eventId', newValue.eventId)
                        setValue('tokenName', newValue.tokenName)
                        setValue('tokenId', newValue.tokenId)
                        setValue('tokenCode', newValue.tokenCode)
                        setValue('tokenConversionRate', newValue.tokenConversionRate)
                      } else {
                        setValue('eventId', '')
                        setValue('tokenId', '')
                        setValue('tokenName', '')
                        setValue('tokenCode', '')
                        setValue('tokenConversionRate', 0)
                      }
                    }}
                  />
                </Grid>
                <Grid item xs={6}>
                  <Autocomplete
                    id='combo-box-demo'
                    disablePortal
                    fullWidth
                    options={listByToken?.data?.data || []}
                    getOptionLabel={(option: IListToken) => option.name}
                    isOptionEqualToValue={(option, value) => option.id === value.id}
                    renderInput={params => (
                      <TextField
                        {...params}
                        className='form-control'
                        label='Event Token'
                        placeholder='Choose Event Token'
                        color='error'
                        {...register(`tokenName`, { required: 'This is required' })}
                        error={get(errors, `tokenName.message`, '') !== ''}
                        helperText={get(errors, 'tokenName.message', undefined)}
                      />
                    )}
                    onChange={(event, value) => {
                      if (value) {
                        const selectedId = value.id
                        const selectedIdName = value.name
                        const selectedIdCode = value.code
                        const selectedIdConvertionRate = value.convertionRate
                        setValue('tokenId', selectedId)
                        setValue('tokenName', selectedIdName)
                        setValue('tokenCode', selectedIdCode)
                        setValue('tokenConversionRate', selectedIdConvertionRate)
                      } else {
                        setValue('tokenId', '')
                        setValue('tokenName', '')
                        setValue('tokenCode', '')
                        setValue('tokenConversionRate', 0)
                      }
                    }}
                    value={mapOption(watchState.tokenName)}
                    disabled={watch('tokenCode') !== ''}
                  />
                </Grid>
              </Grid>
              <Grid marginTop={10}>{renderArea}</Grid>
              <Grid marginTop={10}>{renderQds}</Grid>
              <Card sx={{ mt: 4 }}>
                <CardContent>
                  <Box sx={{ display: 'flex', gap: 3 }}>
                    <Button
                      size='large'
                      type='submit'
                      variant='contained'
                      disabled={mutationAddEvent.isLoading}
                      onClick={handleSubmit(onSubmit)}
                    >
                      Submit
                    </Button>
                    <Button
                      size='large'
                      color='secondary'
                      variant='outlined'
                      onClick={() => {
                        toggleModalKeepEditing()
                      }}
                      disabled={false}
                    >
                      Cancel
                    </Button>
                  </Box>
                </CardContent>
              </Card>
              <ModalKeepEditing
                openModal={openDialogKeepEditing}
                toggle={toggleModalKeepEditing}
                cancelEditing={cancelEditing}
              />
            </CardContent>
          </Card>
        </Grid>
      </>
    )
  }, [
    cancelEditing,
    errors,
    handleSubmit,
    listAreaState,
    listByToken?.data?.data,
    listByTokenFooma?.data,
    mutationAddEvent.isLoading,
    onSubmit,
    openDialogKeepEditing,
    openModalUpload.index,
    openModalUpload.isOpen,
    register,
    renderArea,
    renderModalPreview,
    renderQds,
    setValue,
    toggleModalKeepEditing,
    toggleModalUpload,
    watch,
    watchState.tokenName
  ])

  return RenderMain
}

export default AddEvent
