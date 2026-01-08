import { ChevronLeft, ChevronRight } from '@mui/icons-material';
import {
  Box,
  FormControl,
  IconButton,
  Select,
  Typography
} from '@mui/material';
import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { generatePagination } from 'src/TableWrapper/helpers';
import { TablesType } from '@middleware/types';

const Pagination = (props: TablesType.PaginationProps) => {
  const {
    enablePagination,
    totalData = 0,
    limit = 10,
    offset = 0,
    onChangePagination = () => ({}),
    hidePageSize
  } = props;

  const [pagination, setPagination] =
    useState<TablesType.GeneratedPaginationType>();

  const { totalPages, pages, currentPage, startIndex } = pagination || {};

  const _setPagination = useCallback(
    (_limit: number, _offset: number) => {
      if (_offset < 1 || (totalPages && _offset > totalPages)) {
        return;
      }
      const pager: TablesType.GeneratedPaginationType = generatePagination(
        totalData,
        _offset,
        _limit
      );
      setPagination(pager);
    },
    [totalPages, totalData]
  );

  useEffect(() => {
    if (offset || limit) {
      _setPagination(limit, offset === 0 ? offset + 1 : offset / limit + 1);
    }
  }, [_setPagination, limit, offset]);

  if (enablePagination) {
    return (
      <Box
        sx={{
          px: 5,
          py: 4,
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: 2,
          flexWrap: 'wrap'
        }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1
          }}>
          <IconButton
            disabled={currentPage === 1}
            onClick={() => {
              if (currentPage) {
                onChangePagination({
                  limit: limit,
                  offset: (currentPage - 1) * limit - limit
                });
              }
            }}
            sx={theme => ({
              width: 36,
              height: 36,
              [theme.breakpoints.down('sm')]: { width: 24, height: 24 }
            })}>
            <ChevronLeft />
          </IconButton>

          {startIndex && currentPage && totalPages && totalPages > 5 && (
            <Fragment>
              <IconButton
                onClick={() =>
                  onChangePagination({
                    limit: limit,
                    offset: startIndex * limit - limit
                  })
                }
                sx={theme => ({
                  width: 36,
                  height: 36,
                  [theme.breakpoints.down('sm')]: { width: 24, height: 24 }
                })}>
                <Typography
                  sx={theme => ({
                    [theme.breakpoints.down('sm')]: { fontSize: 14 }
                  })}>
                  {startIndex}
                </Typography>
              </IconButton>
              {currentPage > 4 && <Typography>...</Typography>}
            </Fragment>
          )}

          {/* perlu animation transisi pergantian warna button yg terpilih */}
          {pages?.map((_pages: number) => {
            return (
              <IconButton
                key={_pages.toString()}
                onClick={() =>
                  onChangePagination({
                    limit: limit,
                    offset: _pages * limit - limit
                  })
                }
                sx={theme => ({
                  width: 36,
                  height: 36,
                  [theme.breakpoints.down('sm')]: { width: 24, height: 24 },
                  bgcolor:
                    _pages === currentPage
                      ? theme.palette.primary.main
                      : undefined,
                  '&:hover': {
                    bgcolor:
                      _pages === currentPage
                        ? theme.palette.primary.main
                        : undefined
                  }
                })}>
                <Typography
                  sx={theme => ({
                    color: _pages === currentPage ? 'white' : undefined,
                    '&:hover': {
                      color: _pages === currentPage ? 'white' : undefined
                    },
                    [theme.breakpoints.down('sm')]: { fontSize: 14 }
                  })}>
                  {_pages}
                </Typography>
              </IconButton>
            );
          })}

          {totalPages !== currentPage &&
            totalPages &&
            currentPage &&
            totalPages > 5 &&
            totalPages - currentPage > 3 && (
              <Fragment>
                <Typography>...</Typography>
                <IconButton
                  onClick={() => {
                    if (totalPages) {
                      onChangePagination({
                        limit: limit,
                        offset: totalPages * limit - limit
                      });
                    }
                  }}
                  sx={theme => ({
                    width: 36,
                    height: 36,
                    [theme.breakpoints.down('sm')]: { width: 24, height: 24 }
                  })}>
                  <Typography
                    sx={theme => ({
                      [theme.breakpoints.down('sm')]: { fontSize: 14 }
                    })}>
                    {totalPages}
                  </Typography>
                </IconButton>
              </Fragment>
            )}

          <IconButton
            disabled={totalPages === currentPage || totalPages === 0}
            onClick={() => {
              if (currentPage) {
                onChangePagination({
                  limit: limit,
                  offset: (currentPage + 1) * limit - limit
                });
              }
            }}
            sx={theme => ({
              width: 36,
              height: 36,
              [theme.breakpoints.down('sm')]: { width: 24, height: 24 }
            })}>
            <ChevronRight />
          </IconButton>
        </Box>

        {!hidePageSize && (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 2
            }}>
            <Typography
              variant="body2"
              sx={theme => ({
                [theme.breakpoints.down('sm')]: { fontSize: 14 }
              })}>
              Rows per page:
            </Typography>
            <FormControl>
              <Select
                id="offset"
                sx={theme => ({
                  height: 36,
                  [theme.breakpoints.down('sm')]: { fontSize: 14 }
                })}
                variant="standard"
                native
                value={limit}
                onChange={e => {
                  const { value } = e.target;
                  if (value) {
                    onChangePagination({ offset: 0, limit: Number(value) });
                  }
                }}>
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
              </Select>
            </FormControl>
          </Box>
        )}
      </Box>
    );
  }

  return null;
};

export default Pagination;
