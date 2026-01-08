import { ReactNode } from 'react'
import { CoreUtilsNumbro } from '@backoffice/utils'
import { MRT_ColumnDef } from 'material-react-table'
import { EditPriceListVariant } from '../../types'

/**
 * dokumentasi custom bisa di baca di docs resmi nya
 * https://www.material-react-table.com/
 *
 * @returns
 *
 */

export const columnsVariant = (
  onChangeVariantPrice: (_idx: number, _indexMenuItem: number, _indexMenuCatDetail: number) => ReactNode,
  indexMenuItem: number,
  indexMenuCatDetail: number,
  isInclusive: boolean
): MRT_ColumnDef<EditPriceListVariant>[] => [
  {
    header: 'No.',
    Cell: ({ row }) => row.index + 1,
    size: 10
  },
  {
    accessorKey: 'variantCategoryName',
    header: 'Variant Category',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'variantName',
    header: 'Variant Name',
    Cell: ({ cell }) => (cell.getValue<string>() ? cell.getValue<string>() : <span>-</span>),
    enableColumnFilter: false
  },
  {
    accessorKey: 'baseVariantPrice',
    header: 'Basic Variant Price',
    Cell: ({ cell }) => <span>Rp {CoreUtilsNumbro.default.formatCurrency(cell.getValue<string>())}</span>,
    enableColumnFilter: false
  },
  {
    id: 'variantPrice',
    accessorFn: row => (isInclusive ? row.variantPriceAfterTax : row.variantPriceBeforeTax),
    header: 'Variant Price',
    Header: () => {
      if (isInclusive) {
        return <span>Variant Price After Tax</span>
      } else {
        return <span>Variant Price Before Tax</span>
      }
    },
    Cell: ({ row }) => onChangeVariantPrice(row.index, indexMenuItem, indexMenuCatDetail),
    enableColumnFilter: false
  }
]
