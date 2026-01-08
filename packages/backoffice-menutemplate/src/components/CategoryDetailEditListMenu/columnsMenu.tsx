import { ReactNode } from 'react'
import { MRT_ColumnDef } from 'material-react-table'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { EditPriceListMenu } from '@backoffice/menutemplate/src/types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

export const columnsMenu = (
  onChangeCheckboxPos: (_idx: number, _indexMenuCatDetail: number) => ReactNode,
  onChangeCheckboxFooma: (_idx: number, _indexMenuCatDetail: number) => ReactNode,
  onChangeMenuPrice: (_idx: number, _indexMenuCatDetail: number) => ReactNode,
  indexMenuCatDetail: number,
  data: EditPriceListMenu[],
  isInclusive: boolean
): MRT_ColumnDef<EditPriceListMenu>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    header: 'Menu Name',
    Cell: ({ row }) => data[row.index].menuName,
    enableColumnFilter: false
  },
  {
    header: 'Base Menu Price',
    Header: () => {
      if (isInclusive) {
        return <span>Base Menu Price After Tax</span>
      } else {
        return <span>Base Menu Price Before Tax</span>
      }
    },
    Cell: ({ row }) =>
      isInclusive ? (
        <span>Rp {CoreUtilsNumbro.default.formatCurrency(data[row.index].baseMenuPriceAfterTax.toString())}</span>
      ) : (
        <span>Rp {CoreUtilsNumbro.default.formatCurrency(data[row.index].baseMenuPriceBeforeTax.toString())}</span>
      ),
    enableColumnFilter: false
  },
  {
    header: 'Menu Price',
    Header: () => {
      if (isInclusive) {
        return <span>Menu Price After Tax</span>
      } else {
        return <span>Menu Price Before Tax</span>
      }
    },
    Cell: ({ row }) => onChangeMenuPrice(row.index, indexMenuCatDetail),
    enableColumnFilter: false
  },
  {
    header: 'Show On POS',
    Cell: ({ row }) => onChangeCheckboxPos(row.index, indexMenuCatDetail),
    enableColumnFilter: false
  },
  {
    header: 'Show On Fooma',
    Cell: ({ row }) => onChangeCheckboxFooma(row.index, indexMenuCatDetail),
    enableColumnFilter: false
  }
]
