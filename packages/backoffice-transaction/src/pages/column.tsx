import { Box } from '@mui/material'
import { MRT_ColumnDef } from 'material-react-table'
import { IListTransaction } from '../types'
import { styled } from '@mui/material/styles'
import moment from 'moment'
import { Commons } from '@backoffice/utils'
import { startCase, camelCase, upperCase } from 'lodash'
/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

const ImgStyled = styled('img')(({ theme }) => ({
  width: 34,
  height: 34,
  marginRight: theme.spacing(2),
  marginTop: theme.spacing(-2),
  borderRadius: 17
}))

const statusList = [
  { text: 'Completed', value: 'COMPLETED' },
  { text: 'Waiting', value: 'WAITING' },
  { text: 'Submitted', value: 'SUBMITTED' },
  { text: 'Canceled', value: 'CANCELLED' },
  { text: 'Finished By Outlet', value: 'FINISH_BY_OUTLET' }
]
const transactionType = [
  { text: 'Dine In', value: 'dineIn' },
  { text: 'Delivery', value: 'delivery' },
  { text: 'Take Away', value: 'takeAway' },
  { text: 'Take Away Event', value: 'takeAwayEvent' }
]

const toPascalCase = (str: any) => {
  return upperCase(startCase(camelCase(str)).replace(/ /g, ' '))
}

const columns = (
  actionCalculateCoins: (_row: IListTransaction) => void,
  fetchingSubmit: any,
  toggleModalDeliveryDetails: (_row: IListTransaction) => void,
  toggleModalsDetails: (_row: IListTransaction) => void,
  actionFinishByOutlet: (_row: IListTransaction) => void,
  visible: any
): MRT_ColumnDef<IListTransaction>[] => [
  {
    header: 'Action',
    Cell: ({ row }) => (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={theme => ({
              backgroundColor: theme.palette.primary.main,
              borderRadius: '16px',
              color: '#fff',
              maxWidth: '15ch',
              p: '0.25rem',
              px: '0.75rem',
              textAlign: 'center',
              alignItems: 'center',
              cursor: 'pointer'
            })}
            onClick={() => {
              toggleModalsDetails(row.original)
            }}
          >
            View Details
          </Box>
        </Box>
      </>
    ),
    enableColumnFilter: false,
    enableSorting: false
  },
  {
    accessorKey: 'status',
    header: 'Status',
    filterVariant: 'select',
    filterFn: 'equals',
    filterSelectOptions: statusList,
    Cell: ({ cell, row }) => (
      // <Box
      //   sx={theme => ({
      //     backgroundColor:
      //       cell.getValue<string>() === 'COMPLETED' && row?.original?.transactionType !== 'takeAway'
      //         ? '#e5f8fe'
      //         : cell.getValue<string>() === 'COMPLETED' && row?.original?.transactionType === 'takeAway'
      //         ? '#fff6e5'
      //         : cell.getValue<string>() === 'FINISH_BY_OUTLET'
      //         ? '#eefbe5'
      //         : cell.getValue<string>() === 'WAITING'
      //         ? '#f3eada'
      //         : cell.getValue<string>() === 'SUBMITTED' && row?.original?.transactionType !== 'takeAway'
      //         ? '#eefbe5'
      //         : cell.getValue<string>() === 'SUBMITTED' && row?.original?.transactionType === 'takeAway'
      //         ? '#edeff1'
      //         : theme.palette.error.main,
      //     borderRadius: '16px',
      //     color:
      //       cell.getValue<string>() === 'COMPLETED' && row?.original?.transactionType !== 'takeAway'
      //         ? '#26c4f6'
      //         : cell.getValue<string>() === 'COMPLETED' && row?.original?.transactionType === 'takeAway'
      //         ? '#FDB528'
      //         : cell.getValue<string>() === 'FINISH_BY_OUTLET'
      //         ? '#72e128'
      //         : cell.getValue<string>() === 'WAITING'
      //         ? '#fdb528'
      //         : cell.getValue<string>() === 'SUBMITTED' && row?.original?.transactionType !== 'takeAway'
      //         ? '#72e128'
      //         : cell.getValue<string>() === 'SUBMITTED' && row?.original?.transactionType === 'takeAway'
      //         ? '#6D788D'
      //         : '#fff',
      //     maxWidth: '17ch',
      //     p: '0.25rem',
      //     textAlign: 'center',
      //     alignItems: 'center'
      //   })}
      // >
      //   {cell.getValue<string>() ? (
      //     cell.getValue<string>() === 'FINISH_BY_OUTLET' ? (
      //       <span>Finished By Outlet</span>
      //     ) : cell.getValue<string>() === 'SUBMITTED' && row?.original?.transactionType === 'takeAway' ? (
      //       <span>Un-picked</span>
      //     ) : cell.getValue<string>() === 'COMPLETED' && row?.original?.transactionType === 'takeAway' ? (
      //       <span>Picked Up</span>
      //     ) : (
      //       cell.getValue<string>()
      //     )
      //   ) : (
      //     <span>-</span>
      //   )}
      // </Box>
      <Box
        sx={theme => ({
          backgroundColor:
            cell.getValue<string>() === 'COMPLETED'
              ? '#e5f8fe'
              : cell.getValue<string>() === 'FINISH_BY_OUTLET'
              ? '#eefbe5'
              : cell.getValue<string>() === 'WAITING'
              ? '#f3eada'
              : cell.getValue<string>() === 'SUBMITTED'
              ? '#eefbe5'
              : theme.palette.error.main,
          borderRadius: '16px',
          color:
            cell.getValue<string>() === 'COMPLETED'
              ? '#26c4f6'
              : cell.getValue<string>() === 'FINISH_BY_OUTLET'
              ? '#72e128'
              : cell.getValue<string>() === 'WAITING'
              ? '#fdb528'
              : cell.getValue<string>() === 'SUBMITTED'
              ? '#72e128'
              : '#fff',
          maxWidth: '17ch',
          p: '0.25rem',
          textAlign: 'center',
          alignItems: 'center'
        })}
      >
        {cell.getValue<string>() ? (
          cell.getValue<string>() === 'FINISH_BY_OUTLET' ? (
            <span>Finished By Outlet</span>
          ) : (
            cell.getValue<string>()
          )
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'billNum',
    header: 'Order ID',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'salesNo',
    header: 'Sales No.',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'memberCode',
    header: 'Member Code',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  },
  {
    accessorKey: 'orderDate',
    header: 'Order Date',
    enableColumnFilter: false,
    Cell: ({ cell }) =>
      cell.getValue<string>() ? moment(cell.getValue<string>()).format('DD-MM-YYYY hh:mm A') : <span>-</span>
  },
  {
    accessorKey: 'name',
    header: 'Name',
    enableColumnFilter: false,
    Cell: ({ cell, row }) => (
      <>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <ImgStyled
            src={
              row?.original?.gender === 'M'
                ? '/images/avatars/1.png'
                : row?.original?.gender === 'F'
                ? '/images/avatars/4.png'
                : '/images/avatars/2.png'
            }
            alt='Profile Pic'
          />
          {cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>}
        </Box>
      </>
    )
  },
  {
    accessorKey: 'phoneNumber',
    header: 'No. Handphone',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'email',
    header: 'Email',
    enableColumnFilter: false,
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  // {
  //   accessorKey: 'address',
  //   header: 'Address',
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  // },
  {
    accessorKey: 'transactionType',
    header: 'Transaction Type',
    filterFn: 'equals',
    filterVariant: 'select',
    filterSelectOptions: transactionType,
    Cell: ({ cell, row }) =>
      cell.getValue<string>() ? (
        cell.getValue<string>() === 'delivery' && row?.original?.status !== 'WAITING' ? (
          <Box
            sx={{ color: '#666CFF', cursor: 'pointer' }}
            onClick={() => {
              toggleModalDeliveryDetails(row.original)
            }}
          >
            {cell.getValue<string>().charAt(0).toUpperCase() +
              cell
                .getValue<string>()
                .slice(1)
                .split(/(?=[A-Z])/)
                .join(' ')}
          </Box>
        ) : (
          // : cell.getValue<string>() === 'takeAway' ? (
          // 'Pick Up'
          // )
          cell.getValue<string>().charAt(0).toUpperCase() +
          cell
            .getValue<string>()
            .slice(1)
            .split(/(?=[A-Z])/)
            .join(' ')
        )
      ) : (
        <span>-</span>
      )
  },
  // {
  //   accessorKey: 'menuId',
  //   header: 'Menu ID',
  //   enableColumnFilter: false,
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? <Box sx={{ color: '#666CFF' }}>{cell.getValue<string>()}</Box> : <span>-</span>
  // },
  // {
  //   accessorKey: 'menuName',
  //   header: 'Menu Name',
  //   enableColumnFilter: false,
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  // },
  // {
  //   accessorKey: 'qty',
  //   header: 'QTY',
  //   enableColumnFilter: false,
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  // },
  {
    accessorKey: 'discount',
    header: 'Discount',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box sx={{ paddingLeft: '37px' }}>Rp.</Box> <span>{Commons.numberSeparator(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  // {
  //   accessorKey: 'voucherCode',
  //   header: 'Voucher Code',
  //   enableColumnFilter: false,
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? (
  //       cell.getValue<string>().slice(0, 4) === 'NULL' || cell.getValue<string>().slice(0, 4) === 'null' ? (
  //         <span>-</span>
  //       ) : (
  //         cell.getValue<string>()
  //       )
  //     ) : (
  //       <span>-</span>
  //     )
  // },
  // {
  //   accessorKey: 'voucherType',
  //   header: 'Voucher Type',
  //   enableColumnFilter: false,
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? (
  //       cell.getValue<string>().slice(0, 4) === 'NULL' || cell.getValue<string>().slice(0, 4) === 'null' ? (
  //         <span>-</span>
  //       ) : (
  //         cell.getValue<string>()
  //       )
  //     ) : (
  //       <span>-</span>
  //     )
  // },
  // {
  //   accessorKey: 'voucherProgress',
  //   header: 'Voucher Progress',
  //   enableColumnFilter: false,
  //   Cell: ({ cell }) =>
  //     cell.getValue<string>() ? (
  //       cell.getValue<string>().slice(0, 4) === 'NULL' || cell.getValue<string>().slice(0, 4) === 'null' ? (
  //         <span>-</span>
  //       ) : (
  //         cell.getValue<string>()
  //       )
  //     ) : (
  //       <span>-</span>
  //     )
  // },
  {
    accessorKey: 'deliveryFee',
    header: 'Delivery fee',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>
        {cell.getValue<string>() ? (
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box sx={{ paddingLeft: '37px' }}>Rp.</Box> <span>{Commons.numberSeparator(cell.getValue<string>())}</span>{' '}
          </Box>
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'subTotal',
    header: 'Sub Total',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell, row }) => (
      <Box>
        {cell.getValue<string>() ? (
          row?.original?.transactionType !== 'takeAwayEvent' ? (
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Box sx={{ paddingLeft: '37px' }}>Rp.</Box>{' '}
              <span>{Commons.numberSeparator(cell.getValue<string>())}</span>{' '}
            </Box>
          ) : (
            <span>{Commons.numberSeparator(cell.getValue<string>())} Token</span>
          )
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'totalAmount',
    header: 'TOTAL AMOUNT',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell, row }) => (
      <Box>
        {cell.getValue<string>() ? (
          row?.original?.transactionType !== 'takeAwayEvent' ? (
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Box sx={{ paddingLeft: '37px' }}>Rp.</Box>{' '}
              <span>{Commons.numberSeparator(cell.getValue<string>())}</span>{' '}
            </Box>
          ) : (
            <span>{Commons.numberSeparator(cell.getValue<string>())} Token</span>
          )
        ) : (
          <span>-</span>
        )}
      </Box>
    )
  },
  {
    accessorKey: 'coinUse',
    header: 'Coins Use',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>{cell.getValue<string>() ? Commons.numberSeparator(cell.getValue<string>()) : <span>-</span>}</Box>
    )
  },
  {
    accessorKey: 'earningCoin',
    header: 'Earning coins',
    enableColumnFilter: false,
    muiTableHeadCellProps: {
      align: 'right'
    },
    muiTableBodyCellProps: {
      align: 'right'
    },
    Cell: ({ cell }) => (
      <Box>{cell.getValue<string>() ? Commons.numberSeparator(cell.getValue<string>()) : <span>-</span>}</Box>
    )
  },
  {
    accessorKey: 'brandName',
    header: 'Brand',
    filterFn: 'startsWith',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  // {
  //   accessorKey: 'brandId',
  //   header: 'Brand ID',
  //   filterFn: 'startsWith',
  //   Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  // },
  {
    accessorKey: 'outletName',
    header: 'Outlet',
    filterFn: 'startsWith',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>)
  },
  // {
  //   accessorKey: 'paymentType',
  //   header: 'Payment Type',
  //   Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<string>().toUpperCase() : <span>-</span>)
  // },
  // {
  //   accessorKey: 'isOtherCost',
  //   header: 'Other Cost',
  //   Cell: ({ cell }) =>
  //     cell.getValue<any>() ? (
  //       cell.getValue<any>() === null ? (
  //         <span>-</span>
  //       ) : cell.getValue<any>() === true ? (
  //         <span>Yes</span>
  //       ) : (
  //         <span>No</span>
  //       )
  //     ) : (
  //       <span>-</span>
  //     )
  // },
  // {
  //   header: 'Review',
  //   Cell: ({ row }) =>
  //     row?.original?.rateValue === null ? (
  //       <span>-</span>
  //     ) : row?.original?.rateValue === 1 ? (
  //       <Box
  //         sx={{
  //           alignItems: 'center',
  //           justifyContent: 'center'
  //         }}
  //       >
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //       </Box>
  //     ) : row?.original?.rateValue === 2 ? (
  //       <Box
  //         sx={{
  //           alignItems: 'center',
  //           justifyContent: 'center'
  //         }}
  //       >
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //       </Box>
  //     ) : row?.original?.rateValue === 3 ? (
  //       <Box
  //         sx={{
  //           alignItems: 'center',
  //           justifyContent: 'center'
  //         }}
  //       >
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //       </Box>
  //     ) : row?.original?.rateValue === 4 ? (
  //       <Box
  //         sx={{
  //           alignItems: 'center',
  //           justifyContent: 'center'
  //         }}
  //       >
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //       </Box>
  //     ) : row?.original?.rateValue === 5 ? (
  //       <Box
  //         sx={{
  //           alignItems: 'center',
  //           justifyContent: 'center'
  //         }}
  //       >
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //         <Star
  //           sx={{
  //             fontSize: '20px',
  //             color: '#FDB528'
  //           }}
  //         />
  //       </Box>
  //     ) : (
  //       <span>-</span>
  //     )
  // },
  // {
  //   accessorKey: 'comment',
  //   header: 'Comment',
  //   Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<string>() : <span>-</span>)
  // },
  {
    accessorKey: 'tierName',
    header: 'Member Tier',
    Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<string>() : <span>-</span>)
  },
  {
    accessorKey: 'platform',
    header: 'Platform',
    Cell: ({ cell }) =>
      cell.getValue<any>() ? (
        cell.getValue<string>() === '' || cell.getValue<string>() === null ? (
          <span>-</span>
        ) : cell.getValue<string>() === 'android' ? (
          <span>Android</span>
        ) : cell.getValue<string>() === 'ios' ? (
          <span>iOS</span>
        ) : cell.getValue<string>() === 'POS' ? (
          <span>POS</span>
        ) : cell.getValue<string>().startsWith('chrome') ||
          cell.getValue<string>().startsWith('Chrome') ||
          cell.getValue<string>().startsWith('safari') ||
          cell.getValue<string>().startsWith('Safari') ||
          cell.getValue<string>().startsWith('opera') ||
          cell.getValue<string>().startsWith('Opera') ||
          cell.getValue<string>().startsWith('edge') ||
          cell.getValue<string>().startsWith('Edge') ||
          cell.getValue<string>().startsWith('firefox') ||
          cell.getValue<string>().startsWith('Firefox') ||
          cell.getValue<string>().startsWith('ucbrowser') ? (
          <span>PWA</span>
        ) : (
          <span>{toPascalCase(cell.getValue<string>())}</span>
        )
      ) : (
        <span>-</span>
      )
  },
  {
    accessorKey: 'appVersion',
    header: 'Apps Version',
    Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<string>() : <span>-</span>)
  }
  // {
  //   header: 'Calculate Coin',
  //   enableColumnFilter: false,
  //   Cell: ({ row }) =>
  //     fetchingSubmit === true ? (
  //       <span>Loading..</span>
  //     ) : row?.original?.isCoinRecalculated === true ? (
  //       <Box
  //         sx={{
  //           color: '#FFFFFF',
  //           backgroundColor: '#6D788D',
  //           borderRadius: '16px',
  //           maxWidth: '12ch',
  //           p: '0.25rem',
  //           textAlign: 'center',
  //           alignItems: 'center'
  //         }}
  //       >
  //         Calculated
  //       </Box>
  //     ) : row?.original?.calculate === true ? (
  //       <Box
  //         sx={theme => ({
  //           backgroundColor: visible ? theme.palette.primary.main : '#9A9CB2',
  //           borderRadius: '16px',
  //           color: '#fff',
  //           maxWidth: '12ch',
  //           p: '0.25rem',
  //           textAlign: 'center',
  //           alignItems: 'center',
  //           cursor: 'pointer'
  //         })}
  //         onClick={() => {
  //           if (visible) {
  //             actionCalculateCoins(row.original)
  //           }
  //         }}
  //       >
  //         Calculate
  //       </Box>
  //     ) : (
  //       <span>-</span>
  //     )
  // }
  // {
  //   header: 'Confirm Finish By Outlet',
  //   enableColumnFilter: false,
  //   Cell: ({ row }) =>
  //     row?.original?.status === 'FINISH_BY_OUTLET' ? (
  //       <Box
  //         sx={{
  //           color: '#FFFFFF',
  //           backgroundColor: '#6D788D',
  //           borderRadius: '16px',
  //           maxWidth: '12ch',
  //           p: '0.25rem',
  //           textAlign: 'center',
  //           alignItems: 'center'
  //         }}
  //       >
  //         Confirmed
  //       </Box>
  //     ) : row?.original?.deliveryTrackingStatusNow === 'Finish by Outlet' &&
  //       row?.original?.status === 'SUBMITTED' &&
  //       row?.original?.transactionType === 'delivery' ? (
  //       <Box
  //         sx={theme => ({
  //           backgroundColor: visible ? theme.palette.primary.main : '#9A9CB2',
  //           borderRadius: '16px',
  //           color: '#fff',
  //           maxWidth: '12ch',
  //           p: '0.25rem',
  //           textAlign: 'center',
  //           alignItems: 'center',
  //           cursor: 'pointer'
  //         })}
  //         onClick={() => {
  //           if (visible) {
  //             actionFinishByOutlet(row.original)
  //           }
  //         }}
  //       >
  //         Confirm
  //       </Box>
  //     ) : (
  //       <span>-</span>
  //     )
  // },
  // {
  //   accessorKey: 'confirmedByName',
  //   header: 'Confirmed By',
  //   Cell: ({ cell }) => (cell.getValue<any>() ? cell.getValue<string>() : <span>-</span>)
  // }
]

export default columns
