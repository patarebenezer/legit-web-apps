import { IconButtonProps } from '@mui/material';
import {
  MRT_ColumnDef,
  MRT_Row,
  MRT_TableInstance
} from 'material-react-table';

// Component Props Types
export type TableWrapperProps = {
  column: MRT_ColumnDef<any>[];
  data: any[];
  viewCustomHeader?: boolean;
  customHeader?: React.ReactNode;
  right?: boolean;
  rightComponent?: React.ReactNode;
  rightAction?: {
    label?: string;
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
    onClick?: () => void;
    variant?: 'contained' | 'outlined' | 'text';
    disabled?: boolean;
  };
  enablePagination?: boolean;
  totalData?: number;
  limit?: number;
  offset?: number;
  onChangePagination?: (pagination: PaginationType) => void;
  hidePageSize?: boolean;
  enableSorting?: boolean;
  defaultSorting?: SortingState[];
  onChangeSorting?: (data: SortingState[]) => void;
  isLoading?: boolean;
  enablePinning?: boolean;
  pinningKey?: string[];
  maxHeight?: number;
  renderEmptyData?: React.ReactNode;
  enableTableHead?: boolean;
  enableRowOrdering?: boolean;
  rowDragAndDropProps?:
    | IconButtonProps
    | ((props: {
        table: MRT_TableInstance<any>;
        row: MRT_Row<any>;
      }) => IconButtonProps);
};

export type PaginationProps = {
  enablePagination?: boolean;
  totalData?: number;
  limit?: number;
  offset?: number;
  onChangePagination?: (pagination: PaginationType) => void;
  hidePageSize?: boolean;
};

export type CustomHeaderProps = {
  viewCustomHeader?: boolean;
  customHeader?: React.ReactNode;
  right?: boolean;
  rightComponent?: React.ReactNode;
  rightAction?: {
    label?: string;
    startIcon?: React.ReactNode;
    endIcon?: React.ReactNode;
    onClick?: () => void;
    variant?: 'contained' | 'outlined' | 'text';
    disabled?: boolean;
  };
};

// Data Types
export type GeneratedPaginationType = {
  currentPage: number;
  pageSize: number;
  totalPages: number;
  startPage: number;
  endPage: number;
  startIndex: number | null;
  pages: Array<number>;
};

export type PaginationType = {
  limit: number;
  offset: number;
};

export type SortingState = {
  id: string;
  desc: boolean;
};
