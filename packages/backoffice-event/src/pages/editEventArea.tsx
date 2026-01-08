import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  FormControlLabel,
  FormHelperText,
  Grid,
  IconButton,
  Switch,
  TextField
} from '@mui/material'
import { AxiosResponse } from 'axios'
import { useCallback, useMemo, useState } from 'react'
import { FieldErrors, UseFormHandleSubmit, UseFormRegister, UseFormSetValue } from 'react-hook-form'
import {
  IListOutlet,
  IListToken,
  IPropsEditEvent,
  IPropsListArea,
  IPropsListQds,
  IPropsModalWithIndex
} from 'src/types'
import { get, isEmpty } from 'lodash'
import { ModalKeepEditing, columnsAreaEdit } from 'src/components'
import { AddCircle, Close, FileUpload, Image as ImageFile, Upload } from '@mui/icons-material'
import MaterialReactTable, { MRT_Row } from 'material-react-table'
import columnsQdsEdit from 'src/components/ColumnQdsEdit'
import { UseMutationResult } from '@tanstack/react-query'
import ModalUpload from 'src/components/ModalUpload'

type EditEventAreaProps = {
  listByTokenFooma?: AxiosResponse<any, any>
  listByToken?: AxiosResponse<any, any>
  listByOutlet?: AxiosResponse<any, any>
  dataDetailEvent?: AxiosResponse<any, any>
  mutationUpdateEvent: UseMutationResult<AxiosResponse<any, any>, unknown, IPropsEditEvent, unknown>
  watchState: IPropsEditEvent
  register: UseFormRegister<IPropsEditEvent>
  errors: FieldErrors<IPropsEditEvent>
  setValue: UseFormSetValue<IPropsEditEvent>
  handleSubmit: UseFormHandleSubmit<IPropsEditEvent, undefined>
  onSubmit: (val: IPropsEditEvent) => Promise<void>
  listAreaState: IPropsListArea[]
  setListAreaState: (val: IPropsListArea[]) => void
  filterListArea: () => IPropsListArea[]
  listQdsState: IPropsListQds[]
  setListQdsState: (val: IPropsListQds[]) => void
  filterListQds: () => IPropsListQds[]
  isStatus?: boolean
  setIsStatus: (val?: boolean) => void
  cancelEditing: () => void
}

const EditEventArea = (props: EditEventAreaProps) => {
  const {
    listByTokenFooma,
    listByToken,
    listByOutlet,
    dataDetailEvent,
    mutationUpdateEvent,
    watchState,
    register,
    errors,
    setValue,
    handleSubmit,
    onSubmit,
    listAreaState,
    setListAreaState,
    filterListArea,
    listQdsState,
    setListQdsState,
    filterListQds,
    isStatus,
    setIsStatus,
    cancelEditing
  } = props

  const [openDialogKeepEditing, setOpenDialogKeepEditing] = useState<boolean>(false)

  const [openModalUpload, setOpenModalUpload] = useState<IPropsModalWithIndex>({
    isOpen: false,
    index: 0
  })

  const [openPreviewImage, setOpenPreviewImage] = useState<IPropsModalWithIndex>({
    isOpen: false,
    index: 0
  })

  const toggleModalKeepEditing = useCallback(() => {
    setOpenDialogKeepEditing(!openDialogKeepEditing)
  }, [openDialogKeepEditing])

  const generateUUID = (): string => {
    let generateByTime = new Date().getTime()

    const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      const r = (generateByTime + Math.random() * 16) % 16 | 0
      generateByTime = Math.floor(generateByTime / 16)
      return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
    })

    return uuid
  }

  const mapOptionTokenFooma = (data: any) => {
    let tempOption: any = []
    tempOption = {
      eventId: data,
      eventName: data,
      eventToken: data
    }

    return tempOption
  }

  const mapOptionTokenOMS = (data: any) => {
    let tempOption: any = []
    tempOption = {
      id: data,
      name: data
    }

    return tempOption
  }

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

  const handleAddRow = useCallback(() => {
    setListAreaState([
      ...listAreaState,
      {
        id: generateUUID(),
        areaName: '',
        areaTitle: '',
        areaCode: '',
        isDelete: false,
        sequence: 0,
        outletIds: [],
        isShownInFooma: false,
        imgUrl: ''
      }
    ])
  }, [listAreaState, setListAreaState])

  const handleAddRowQds = useCallback(() => {
    setListQdsState([
      ...listQdsState,
      {
        id: generateUUID(),
        queueDisplayCode: '',
        queueDisplayName: '',
        isDelete: false,
        sequence: 0,
        listOutlet: []
      }
    ])
  }, [listQdsState, setListQdsState])

  const handleRemoveRow = useCallback(
    (data: IPropsListArea) => {
      if (dataDetailEvent?.data?.listArea?.findIndex((e: IPropsListArea) => e.id === data.id) === -1) {
        setListAreaState(listAreaState.filter(e => e.id !== data.id))
      } else {
        setListAreaState(
          listAreaState.map(area => {
            if (area.id === data.id) {
              return {
                ...area,
                isDelete: true
              }
            }
            return area
          })
        )
      }
    },
    [dataDetailEvent?.data?.listArea, listAreaState, setListAreaState]
  )

  const handleRemoveRowQds = useCallback(
    (data: IPropsListQds) => {
      if (dataDetailEvent?.data?.listQueueDisplay?.findIndex((e: IPropsListQds) => e.id === data.id) === -1) {
        setListQdsState(listQdsState.filter(e => e.id !== data.id))
      } else {
        setListQdsState(
          listQdsState.map(area => {
            if (area.id === data.id) {
              return {
                ...area,
                isDelete: true
              }
            }
            return area
          })
        )
      }
    },
    [dataDetailEvent?.data?.listQueueDisplay, listQdsState, setListQdsState]
  )

  const inputAreaTitle = useCallback(
    (id?: string) => {
      const data = watchState.listArea.find(e => e.id === id)
      const idx = watchState.listArea.findIndex(e => e.id === id)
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
            {...register(`listArea.${idx}.areaTitle`, { required: 'This is required' })}
            error={get(errors, `listArea.${idx}.areaTitle`, '') !== ''}
            value={data?.areaTitle ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...listAreaState]
              const findIdx = temp.findIndex(e => e.id === id)
              temp[findIdx].areaTitle = val.target.value
              setListAreaState(temp)
            }}
          />
          {errors?.listArea && errors?.listArea[idx]?.areaTitle && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listArea && errors?.listArea[idx]?.areaTitle?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, listAreaState, register, setListAreaState, watchState.listArea]
  )

  const inputAreaName = useCallback(
    (id?: string) => {
      const data = watchState.listArea.find(e => e.id === id)
      const idx = watchState.listArea.findIndex(e => e.id === id)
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
            {...register(`listArea.${idx}.areaName`, { required: 'This is required' })}
            error={get(errors, `listArea.${idx}.areaName`, '') !== ''}
            value={data?.areaName ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...filterListArea()]
              const findIdx = temp.findIndex(e => e.id === id)
              temp[findIdx].areaName = val.target.value
              setListAreaState(temp)
            }}
          />
          {errors?.listArea && errors?.listArea[idx]?.areaName && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listArea && errors?.listArea[idx]?.areaName?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, filterListArea, register, setListAreaState, watchState.listArea]
  )

  const inputAreaCode = useCallback(
    (id?: string) => {
      const data = watchState.listArea.find(e => e.id === id)
      const idx = watchState.listArea.findIndex(e => e.id === id)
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
            {...register(`listArea.${idx}.areaCode`, {
              required: 'This is required',
              validate: {
                unique: (value: string) => {
                  const existingAreaCodes = filterListArea().map(area => area.areaCode.toLowerCase())
                  const isDuplicate = existingAreaCodes.filter(code => code === value.toLowerCase()).length > 1
                  return !isDuplicate || 'Code must be unique'
                }
              }
            })}
            error={get(errors, `listArea.${idx}.areaCode`, '') !== ''}
            value={data?.areaCode ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...filterListArea()]
              const findIdx = temp.findIndex(e => e.id === id)
              temp[findIdx].areaCode = val.target.value
              setListAreaState(temp)
            }}
          />
          {errors?.listArea && errors?.listArea[idx]?.areaCode && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listArea && errors?.listArea[idx]?.areaCode?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, filterListArea, register, setListAreaState, watchState.listArea]
  )

  const selectOutlet = useCallback(
    (_idx: number) => {
      const selectedOutletId = filterListArea()[_idx]?.outletIds ?? []

      const handleSelectOutlet = (event: React.ChangeEvent<{}>, newValue: IListOutlet[] | null) => {
        const selectedOutletIds = newValue ? newValue.map(item => item.outletId) : []
        const updatedListAreaState = filterListArea().map((area, index) => {
          if (index === _idx) {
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
                {...register(`listArea.${_idx}.outletIds`, {
                  required: selectedOutletId.length === 0 ? 'This is required' : false
                })}
                error={!!errors?.listArea?.[_idx]?.outletIds}
                helperText={errors?.listArea?.[_idx]?.outletIds?.message}
                name={`listArea.${_idx}.outletIds`}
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
    [errors?.listArea, filterListArea, filterListOutlet, listByOutlet?.data?.data, register, setListAreaState]
  )

  const checkedFooma = useCallback(
    (_idx: number) => {
      return (
        <Grid item xs={2.5}>
          <FormControlLabel
            control={
              <Checkbox
                onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
                  const temp = [...filterListArea()]
                  temp[_idx].isShownInFooma = val.target.checked
                  setListAreaState(temp)
                }}
                checked={filterListArea()[_idx].isShownInFooma ?? false}
              />
            }
            label='Fooma'
          />
        </Grid>
      )
    },
    [filterListArea, setListAreaState]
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
      const splitImageName = filterListArea()[_idAreaImage]?.imgUrl
        ? filterListArea()[_idAreaImage]?.imgUrl?.split('/')
        : []
      const imageName = splitImageName.length > 0 ? splitImageName[splitImageName?.length - 1] : ''
      return (
        <Grid item xs={2.5}>
          {filterListArea()[_idAreaImage].imgUrl ? (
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
                  const temp = [...filterListArea()]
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
    [filterListArea, setListAreaState, toggleModalUpload]
  )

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
            columns={columnsAreaEdit(
              inputAreaTitle,
              inputAreaName,
              inputAreaCode,
              selectOutlet,
              checkedFooma,
              uploadAreaImage,
              filterListArea(),
              handleRemoveRow
            )}
            data={filterListArea() ?? []}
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
    filterListArea,
    handleAddRow,
    handleRemoveRow,
    inputAreaCode,
    inputAreaName,
    inputAreaTitle,
    listAreaState,
    selectOutlet,
    setListAreaState,
    setValue,
    uploadAreaImage
  ])

  const inputQdsCode = useCallback(
    (idQds?: string) => {
      const data = watchState.listQueueDisplay.find(e => e.id === idQds)
      const idx = watchState.listQueueDisplay.findIndex(e => e.id === idQds)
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
            {...register(`listQueueDisplay.${idx}.queueDisplayCode`, {
              required: 'This is required',
              validate: {
                unique: (value: string) => {
                  const existingAreaCodes = filterListQds().map(area => area.queueDisplayCode.toLowerCase())
                  const isDuplicate = existingAreaCodes.filter(code => code === value.toLowerCase()).length > 1
                  return !isDuplicate || 'Code must be unique'
                }
              },
              pattern: /^[^\s]*$/
            })}
            error={get(errors, `listQueueDisplay.${idx}.queueDisplayCode`, '') !== ''}
            value={data?.queueDisplayCode ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...filterListQds()]
              const findIdx = temp.findIndex(e => e.id === idQds)
              temp[findIdx].queueDisplayCode = val.target.value
              setListQdsState(temp)
            }}
          />
          {errors?.listQueueDisplay && errors?.listQueueDisplay[idx]?.queueDisplayCode && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listQueueDisplay[idx]?.queueDisplayCode?.type === 'pattern'
                ? 'Character space is not allowed'
                : errors?.listQueueDisplay[idx]?.queueDisplayCode?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, filterListQds, register, setListQdsState, watchState.listQueueDisplay]
  )

  const inputQdsName = useCallback(
    (idQds?: string) => {
      const data = watchState.listQueueDisplay.find(e => e.id === idQds)
      const idx = watchState.listQueueDisplay.findIndex(e => e.id === idQds)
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
            {...register(`listQueueDisplay.${idx}.queueDisplayName`, { required: 'This is required' })}
            error={get(errors, `listQueueDisplay.${idx}.queueDisplayName`, '') !== ''}
            value={data?.queueDisplayName ?? ''}
            onChange={(val: React.ChangeEvent<HTMLInputElement>) => {
              const temp = [...filterListQds()]
              const findIdx = temp.findIndex(e => e.id === idQds)
              temp[findIdx].queueDisplayName = val.target.value
              setListQdsState(temp)
            }}
          />
          {errors?.listQueueDisplay && errors?.listQueueDisplay[idx]?.queueDisplayName && (
            <FormHelperText sx={{ color: 'error.main' }}>
              {errors?.listQueueDisplay && errors?.listQueueDisplay[idx]?.queueDisplayName?.message}
            </FormHelperText>
          )}
        </Grid>
      )
    },
    [errors, filterListQds, register, setListQdsState, watchState.listQueueDisplay]
  )

  const selectOutletQds = useCallback(
    (_idx: number) => {
      const selectedOutletId = filterListQds()[_idx]?.listOutlet ?? []
      const selectedOutletIdValue = filterListQds()[_idx]?.listOutlet?.map(val => val.outletId) ?? []

      let required: boolean | string = false
      if (selectedOutletId.length === 0) {
        required = 'This is required'
      } else if (selectedOutletId.length > 4) {
        required = 'Max 4 Outlet'
      }

      const handleSelectOutlet = (event: React.ChangeEvent<{}>, newValue: IListOutlet[] | null) => {
        const selectedOutletIds = newValue ? newValue.map(item => item.outletId) : []
        const updatedListQdsState = filterListQds().map((area, index) => {
          if (index === _idx) {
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
                {...register(`listQueueDisplay.${_idx}.listOutlet`, {
                  required: required
                })}
                error={!!errors?.listQueueDisplay?.[_idx]?.listOutlet}
                helperText={errors?.listQueueDisplay?.[_idx]?.listOutlet?.message}
                name={`listQueueDisplay.${_idx}.listOutlet`}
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
    [filterListQds, filterListOutletQds, listByOutlet?.data?.data, setListQdsState, register, errors?.listQueueDisplay]
  )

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
                    Add Qds
                  </Button>
                </Box>
              </DialogActions>
            </Grid>
          </Grid>
        </Card>
        <CardContent>
          <MaterialReactTable
            columns={columnsQdsEdit(inputQdsCode, inputQdsName, selectOutletQds, handleRemoveRowQds)}
            data={filterListQds() ?? []}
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
                    (hoveredRow as MRT_Row<IPropsListQds>).index,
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
  }, [
    filterListQds,
    handleAddRowQds,
    handleRemoveRowQds,
    inputQdsCode,
    inputQdsName,
    listQdsState,
    selectOutletQds,
    setListQdsState,
    setValue
  ])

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
                {filterListArea()[openPreviewImage.index] && (
                  <img
                    width={'100%'}
                    height={500}
                    style={{ objectFit: 'contain' }}
                    alt={filterListArea()[openPreviewImage.index].imgUrl}
                    src={filterListArea()[openPreviewImage.index].imgUrl}
                  />
                )}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }, [filterListArea, openPreviewImage.index, openPreviewImage.isOpen])

  const RenderMain = useMemo(() => {
    return (
      <Card>
        <ModalUpload
          isOpen={openModalUpload.isOpen}
          index={openModalUpload.index}
          onClose={() => toggleModalUpload()}
          setLinkImage={(data, index) => {
            const temp = [...filterListArea()]
            temp[index].imgUrl = data
            setListAreaState(temp)
          }}
        />
        {renderModalPreview}
        <CardHeader title='View Event Area' />
        <CardContent>
          <Grid container spacing={5}>
            <Grid item xs={6}>
              <Autocomplete
                disablePortal
                freeSolo
                id='combo-box-demo'
                options={listByTokenFooma?.data || []}
                getOptionLabel={(options: any) => options.eventName}
                value={mapOptionTokenFooma(watchState.eventName)}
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
                    setValue('eventName', newValue.eventName)
                    setValue('tokenName', newValue.tokenName)
                    setValue('tokenId', newValue.tokenId)
                    setValue('tokenCode', newValue.tokenCode)
                    setValue('tokenConversionRate', newValue.tokenConversionRate)
                  } else {
                    setValue('eventName', '')
                    setValue('tokenName', '')
                    setValue('tokenCode', '')
                    setValue('tokenConversionRate', 0)
                  }
                }}
                disabled
              />
            </Grid>
            <Grid item xs={6}>
              <Autocomplete
                id='combo-box-demo'
                disablePortal
                fullWidth
                options={listByToken?.data?.data || []}
                getOptionLabel={(option: IListToken) => option.name}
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
                value={mapOptionTokenOMS(watchState.tokenName)}
                disabled={watchState.tokenCode !== ''}
              />
            </Grid>
          </Grid>
          <Grid marginTop={10}>{renderArea}</Grid>
          <Grid marginTop={10}>{renderQds}</Grid>
          <Grid item xs={12} sx={{ paddingBottom: '28px' }} marginTop={10}>
            <FormControlLabel
              control={
                <Switch
                  checked={isStatus}
                  onChange={(_, val) => {
                    setIsStatus(val)
                  }}
                />
              }
              label='Active'
            />
          </Grid>
          <Card sx={{ mt: 4 }}>
            <CardContent>
              <Box sx={{ display: 'flex', gap: 3 }}>
                <Button
                  size='large'
                  type='submit'
                  variant='contained'
                  disabled={mutationUpdateEvent.isLoading}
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
    )
  }, [
    cancelEditing,
    errors,
    filterListArea,
    handleSubmit,
    isStatus,
    listByToken?.data?.data,
    listByTokenFooma?.data,
    mutationUpdateEvent.isLoading,
    onSubmit,
    openDialogKeepEditing,
    openModalUpload.index,
    openModalUpload.isOpen,
    register,
    renderArea,
    renderQds,
    renderModalPreview,
    setIsStatus,
    setListAreaState,
    setValue,
    toggleModalKeepEditing,
    toggleModalUpload,
    watchState.eventName,
    watchState.tokenCode,
    watchState.tokenName
  ])

  return RenderMain
}

export default EditEventArea
