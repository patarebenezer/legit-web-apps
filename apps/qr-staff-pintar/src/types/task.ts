import { KPI_TYPE, TASK_REPEAT } from '@src/constants/task';
import { ApiCallback } from './api';

export type TaskItem = {
  id: string;
  taskName: string;
  kpiType: KPI_TYPE;
  startDate: string;
  endDate: string;
  currentValue: number;
  doneAt: string | null;
  totalTarget: number;
  repeat: TASK_REPEAT;
};

export interface TaskListResponse extends ApiCallback {
  data: TaskItem[];
  total: number;
  pageIndex: number;
  numberOfPages: number;
}

export type TaskParamsType = {
  pageSize: number;
  pageIndex: number;
};
