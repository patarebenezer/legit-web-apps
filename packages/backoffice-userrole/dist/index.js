'use strict'
var ne = Object.create
var y = Object.defineProperty
var le = Object.getOwnPropertyDescriptor
var me = Object.getOwnPropertyNames
var de = Object.getPrototypeOf,
  ue = Object.prototype.hasOwnProperty
var k = (a, e) => {
    for (var s in e) y(a, s, { get: e[s], enumerable: !0 })
  },
  U = (a, e, s, n) => {
    if ((e && typeof e == 'object') || typeof e == 'function')
      for (let l of me(e))
        !ue.call(a, l) && l !== s && y(a, l, { get: () => e[l], enumerable: !(n = le(e, l)) || n.enumerable })
    return a
  }
var T = (a, e, s) => (
    (s = a != null ? ne(de(a)) : {}), U(e || !a || !a.__esModule ? y(s, 'default', { value: a, enumerable: !0 }) : s, a)
  ),
  pe = a => U(y({}, '__esModule', { value: !0 }), a)
var Ne = {}
k(Ne, {
  CoreAddUserrolePage: () => ae,
  CoreEditUserrolePage: () => j,
  CoreUserroleActions: () => V,
  CoreUserrolePage: () => _,
  CoreUserroleReducer: () => q,
  CoreUserroleServices: () => v,
  ICoreUserroleTypes: () => z
})
module.exports = pe(Ne)
var M = require('@reduxjs/toolkit')
var ce = { filter: { group: '', status: '', search: '', limit: 20, page: 0 } },
  P = ce
var ge = (0, M.createSlice)({
    name: 'BACKOFFICE-BRAND',
    initialState: P,
    reducers: { brandGetList: (a, e) => ({ ...a, filter: e.payload }) }
  }),
  { name: Re, actions: V, reducer: q } = ge
var z = {}
var v = {}
k(v, { branchOnrequestGetList: () => A })
var H = T(require('@backoffice/utils')),
  A = async a => await H.HttpClient.post('/core/backoffice/brand/inquireListBrand', a)
var p = require('react'),
  K = T(require('material-react-table'))
var c = require('@mui/material'),
  u = require('react/jsx-runtime'),
  fe = a => [
    {
      accessorKey: 'brandId',
      header: 'Id',
      Cell: ({ cell: e }) => (e.getValue() ? e.getValue() : (0, u.jsx)('span', { children: '-' }))
    },
    {
      accessorKey: 'brandGroup',
      header: 'Role Name',
      Cell: ({ cell: e }) => (e.getValue() ? e.getValue() : (0, u.jsx)('span', { children: '-' }))
    },
    {
      accessorKey: 'brandName',
      header: 'Module Access',
      Cell: ({ cell: e }) => (e.getValue() ? e.getValue() : (0, u.jsx)('span', { children: '-' }))
    },
    {
      accessorKey: 'isActive',
      header: 'Status',
      Cell: ({ cell: e }) =>
        (0, u.jsx)(c.Box, {
          sx: s => ({
            backgroundColor: e.getValue() === !1 ? '#ffeae9' : '#eefbe5',
            borderRadius: '16px',
            color: e.getValue() === !1 ? '#ff4d49' : '#72e128',
            maxWidth: '9ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center'
          }),
          children: e.getValue() === !0 ? 'Active' : 'InActive'
        }),
      Filter: ({ column: e }) =>
        (0, u.jsxs)(c.Select, {
          labelId: 'demo-simple-select-label',
          id: 'demo-simple-select',
          value: e.getFilterValue(),
          label: 'Status',
          size: 'small',
          onChange: s => e.setFilterValue(s.target.value),
          children: [
            (0, u.jsx)(c.MenuItem, { value: 'active', children: 'Active' }),
            (0, u.jsx)(c.MenuItem, { value: 'inactive', children: 'InActive' })
          ]
        })
    },
    {
      header: 'Action',
      Cell: ({ row: e }) =>
        (0, u.jsx)(c.Box, {
          sx: s => ({
            backgroundColor: s.palette.primary.main,
            borderRadius: '16px',
            color: '#fff',
            maxWidth: '12ch',
            p: '0.25rem',
            textAlign: 'center',
            alignItems: 'center',
            cursor: 'pointer'
          }),
          onClick: () => {
            a(e.original)
          },
          children: 'View Details'
        }),
      enableColumnFilter: !1
    }
  ],
  W = fe
var O = require('@mui/icons-material')
var E = require('@tanstack/react-query')
var g = require('lodash'),
  be = a => {
    let { columnFilters: e, globalFilter: s, pagination: n, sorting: l } = a
    return (0, E.useQuery)(
      ['brand-table-data', e, s, n.pageIndex, n.pageSize, l],
      async () => {
        let C = {
            group: (0, g.toString)((0, g.head)(e.filter(f => f.id === 'brandGroup'))?.value) ?? '',
            brandName: (0, g.toString)((0, g.head)(e.filter(f => f.id === 'brandName'))?.value) ?? '',
            status: (0, g.toString)((0, g.head)(e.filter(f => f.id === 'isActive'))?.value) ?? '',
            search: s,
            limit: n.pageSize,
            page: n.pageIndex
          },
          { data: x } = await A(C)
        return x
      },
      { keepPreviousData: !0 }
    )
  },
  S = be
var d = require('@mui/material'),
  J = require('next/router'),
  m = require('react/jsx-runtime'),
  Ce = () => {
    let a = (0, J.useRouter)(),
      [e, s] = (0, p.useState)([]),
      [n, l] = (0, p.useState)(''),
      [b, C] = (0, p.useState)([]),
      [x, f] = (0, p.useState)({ pageIndex: 0, pageSize: 10 }),
      ie = S({ columnFilters: e, globalFilter: n, pagination: x, sorting: b }),
      { data: h, isError: N, isFetching: w, isLoading: D, refetch: G } = ie,
      B = (0, p.useCallback)(
        () =>
          (0, m.jsxs)(d.Box, {
            sx: { display: 'flex', gap: '1rem', p: '0.5rem', flexWrap: 'wrap' },
            children: [
              (0, m.jsx)(d.Tooltip, {
                arrow: !0,
                title: 'Refresh Data',
                children: (0, m.jsx)(d.IconButton, { onClick: () => G(), children: (0, m.jsx)(O.Refresh, {}) })
              }),
              (0, m.jsx)(d.Button, {
                color: 'primary',
                variant: 'contained',
                onClick: () => {
                  a.push('/user-role/add')
                },
                children: 'Add Role'
              })
            ]
          }),
        [G, a]
      ),
      L = (0, p.useCallback)(
        se => {
          a.push('/user-role/detail')
        },
        [a]
      )
    return (0, p.useMemo)(
      () =>
        (0, m.jsx)(m.Fragment, {
          children: (0, m.jsxs)(d.Card, {
            children: [
              (0, m.jsx)(d.CardHeader, { title: 'List Role' }),
              (0, m.jsx)(K.default, {
                columns: W(L),
                data: h?.data ?? [],
                initialState: { showColumnFilters: !1, density: 'compact' },
                manualFiltering: !0,
                manualPagination: !0,
                enableStickyHeader: !0,
                enableStickyFooter: !0,
                muiTableBodyRowProps: ({ row: se }) => ({ sx: { backgroundColor: '#FFFFFF', cursor: 'pointer' } }),
                muiToolbarAlertBannerProps: N ? { color: 'error', children: 'Error loading data' } : void 0,
                renderTopToolbarCustomActions: B,
                onColumnFiltersChange: s,
                onGlobalFilterChange: l,
                onPaginationChange: f,
                onSortingChange: C,
                enableRowSelection: !1,
                positionToolbarAlertBanner: 'bottom',
                rowCount: h?.totalData ?? 0,
                state: {
                  columnFilters: e,
                  globalFilter: n,
                  isLoading: D,
                  pagination: x,
                  showAlertBanner: N,
                  showProgressBars: w,
                  sorting: b
                },
                muiTableContainerProps: { sx: { maxHeight: '600px' } }
              })
            ]
          })
        }),
      [D, L, h?.data, h?.totalData, N, B, e, n, x, w, b]
    )
  },
  _ = Ce
var I = require('react'),
  t = require('@mui/material'),
  Q = require('react-hook-form'),
  X = require('next/router'),
  Y = T(require('@mui/material/Autocomplete')),
  Z = require('lodash'),
  $ = require('@mui/x-data-grid')
var xe = [
    { flex: 0.1, field: 'id', minWidth: 80, headerName: 'ID' },
    { flex: 0.1, field: 'lastName', minWidth: 80, headerName: 'lastName' },
    { flex: 0.1, field: 'firstName', minWidth: 80, headerName: 'firstName' }
  ],
  F = xe
var o = require('react/jsx-runtime'),
  he = [
    { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
    { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
    { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
    { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
    { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
    { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
    { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
    { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 }
  ]
function ye() {
  let a = (0, X.useRouter)(),
    {
      register: e,
      reset: s,
      formState: { errors: n }
    } = (0, Q.useForm)({
      defaultValues: {
        widgetType: '',
        widgetDescription: '',
        position: 0,
        defaultView: !0,
        validFrom: '',
        validTo: '',
        isActive: !0,
        linkUrl: ''
      }
    }),
    l = (0, I.useMemo)(
      () =>
        (0, o.jsx)(o.Fragment, {
          children: (0, o.jsxs)(t.Card, {
            sx: { mt: 5 },
            children: [
              (0, o.jsx)(t.CardHeader, { title: 'Detail Role', titleTypographyProps: { variant: 'h6' } }),
              (0, o.jsx)(t.CardContent, {
                children: (0, o.jsx)('form', {
                  children: (0, o.jsx)(t.Grid, {
                    container: !0,
                    spacing: 5,
                    children: (0, o.jsxs)(t.DialogContent, {
                      sx: { padding: 10 },
                      children: [
                        (0, o.jsx)(t.Grid, {
                          item: !0,
                          xs: 12,
                          children: (0, o.jsx)(t.TextField, {
                            size: 'small',
                            className: 'form-control',
                            label: 'ID',
                            disabled: !0,
                            fullWidth: !0,
                            sx: { mb: 5 }
                          })
                        }),
                        (0, o.jsxs)(t.Grid, {
                          item: !0,
                          xs: 12,
                          children: [
                            (0, o.jsx)(Y.default, {
                              disablePortal: !0,
                              id: 'combo-box-demo',
                              options: [],
                              sx: { mb: 5 },
                              renderInput: C =>
                                (0, o.jsx)(t.TextField, {
                                  ...C,
                                  ...e('widgetDescription', { required: 'This is required.' }),
                                  className: 'form-control',
                                  placeholder: 'Choose Role Name',
                                  size: 'small',
                                  label: 'Role Name',
                                  id: 'outlined-search',
                                  color: 'error',
                                  error: (0, Z.get)(n, 'widgetDescription.message', '') !== ''
                                })
                            }),
                            n.widgetDescription &&
                              (0, o.jsx)(t.FormHelperText, {
                                sx: { color: 'error.main' },
                                children: n.widgetDescription.message
                              })
                          ]
                        }),
                        (0, o.jsxs)(t.Grid, {
                          item: !0,
                          xs: 12,
                          children: [
                            (0, o.jsx)(t.Typography, { variant: 'body2', sx: { mb: 5 }, children: 'Module Access' }),
                            (0, o.jsx)($.DataGrid, {
                              rows: he,
                              columns: F,
                              pageSize: 5,
                              checkboxSelection: !0,
                              disableSelectionOnClick: !0
                            })
                          ]
                        }),
                        (0, o.jsxs)(t.Grid, {
                          item: !0,
                          xs: 12,
                          children: [
                            (0, o.jsx)(t.Typography, { variant: 'body2', sx: { mt: 5 }, children: 'Status' }),
                            (0, o.jsx)(t.FormControl, {
                              fullWidth: !0,
                              sx: { mb: 5 },
                              children: (0, o.jsxs)(t.RadioGroup, {
                                'aria-labelledby': 'demo-controlled-radio-buttons-group',
                                name: 'controlled-radio-buttons-group',
                                row: !0,
                                children: [
                                  (0, o.jsx)(t.FormControlLabel, {
                                    value: !0,
                                    control: (0, o.jsx)(t.Radio, {
                                      ...e('isActive', { required: 'This is required' })
                                    }),
                                    label: 'Active'
                                  }),
                                  (0, o.jsx)(t.FormControlLabel, {
                                    value: !1,
                                    control: (0, o.jsx)(t.Radio, {
                                      ...e('isActive', { required: 'This is required' })
                                    }),
                                    label: 'InActive'
                                  })
                                ]
                              })
                            })
                          ]
                        }),
                        (0, o.jsx)(t.DialogActions, {
                          sx: { pt: 0, display: 'flex', justifyContent: 'center' },
                          children: (0, o.jsxs)(t.Box, {
                            className: 'demo-space-x',
                            children: [
                              (0, o.jsx)(t.Button, {
                                size: 'large',
                                color: 'secondary',
                                variant: 'outlined',
                                onClick: () => {
                                  s({
                                    widgetType: '',
                                    widgetDescription: '',
                                    position: 0,
                                    defaultView: !0,
                                    validFrom: '',
                                    validTo: '',
                                    isActive: !0,
                                    linkUrl: ''
                                  }),
                                    a.push('/products')
                                },
                                children: 'Cancel'
                              }),
                              (0, o.jsx)(t.Button, {
                                size: 'large',
                                type: 'submit',
                                variant: 'contained',
                                children: 'Save Changes'
                              })
                            ]
                          })
                        })
                      ]
                    })
                  })
                })
              })
            ]
          })
        }),
      [n, e, s, a]
    )
  return (0, I.useMemo)(() => (0, o.jsx)(o.Fragment, { children: l }), [l])
}
var j = ye
var R = require('react'),
  r = require('@mui/material'),
  ee = require('react-hook-form'),
  te = require('next/router'),
  re = require('lodash')
var oe = require('@mui/x-data-grid'),
  i = require('react/jsx-runtime'),
  ve = [
    { id: 1, lastName: 'Snow', firstName: 'Jon', age: 35 },
    { id: 2, lastName: 'Lannister', firstName: 'Cersei', age: 42 },
    { id: 3, lastName: 'Lannister', firstName: 'Jaime', age: 45 },
    { id: 4, lastName: 'Stark', firstName: 'Arya', age: 16 },
    { id: 5, lastName: 'Targaryen', firstName: 'Daenerys', age: null },
    { id: 6, lastName: 'Melisandre', firstName: null, age: 150 },
    { id: 7, lastName: 'Clifford', firstName: 'Ferrara', age: 44 },
    { id: 8, lastName: 'Frances', firstName: 'Rossini', age: 36 },
    { id: 9, lastName: 'Roxie', firstName: 'Harvey', age: 65 }
  ]
function Fe() {
  let a = (0, te.useRouter)(),
    {
      register: e,
      reset: s,
      formState: { errors: n }
    } = (0, ee.useForm)({
      defaultValues: {
        widgetType: '',
        widgetDescription: '',
        position: 0,
        defaultView: !0,
        validFrom: '',
        validTo: '',
        isActive: !0,
        linkUrl: ''
      }
    }),
    l = (0, R.useMemo)(
      () =>
        (0, i.jsx)(i.Fragment, {
          children: (0, i.jsxs)(r.Card, {
            sx: { mt: 5 },
            children: [
              (0, i.jsx)(r.CardHeader, { title: 'Add Role', titleTypographyProps: { variant: 'h6' } }),
              (0, i.jsx)(r.CardContent, {
                children: (0, i.jsx)('form', {
                  children: (0, i.jsx)(r.Grid, {
                    container: !0,
                    spacing: 5,
                    children: (0, i.jsxs)(r.DialogContent, {
                      sx: { padding: 10 },
                      children: [
                        (0, i.jsxs)(r.Grid, {
                          item: !0,
                          xs: 12,
                          children: [
                            (0, i.jsx)(r.TextField, {
                              size: 'small',
                              className: 'form-control',
                              label: 'Role Name',
                              id: 'outlined-search',
                              fullWidth: !0,
                              placeholder: 'Enter Role Name',
                              sx: { mb: 5 },
                              ...e('widgetType', { required: 'This is required', maxLength: 32, minLength: 3 }),
                              color: 'error',
                              error: (0, re.get)(n, 'widgetType.message', '') !== ''
                            }),
                            n.widgetType &&
                              (0, i.jsx)(r.FormHelperText, {
                                sx: { color: 'error.main' },
                                children: n.widgetType.message
                              })
                          ]
                        }),
                        (0, i.jsxs)(r.Grid, {
                          item: !0,
                          xs: 12,
                          children: [
                            (0, i.jsx)(r.Typography, { variant: 'body2', sx: { mb: 5 }, children: 'Module Access' }),
                            (0, i.jsx)(oe.DataGrid, {
                              rows: ve,
                              columns: F,
                              pageSize: 5,
                              checkboxSelection: !0,
                              disableSelectionOnClick: !0
                            })
                          ]
                        }),
                        (0, i.jsxs)(r.Grid, {
                          item: !0,
                          xs: 12,
                          children: [
                            (0, i.jsx)(r.Typography, { variant: 'body2', sx: { mt: 5 }, children: 'Status' }),
                            (0, i.jsx)(r.FormControl, {
                              fullWidth: !0,
                              sx: { mb: 5 },
                              children: (0, i.jsxs)(r.RadioGroup, {
                                'aria-labelledby': 'demo-controlled-radio-buttons-group',
                                name: 'controlled-radio-buttons-group',
                                row: !0,
                                children: [
                                  (0, i.jsx)(r.FormControlLabel, {
                                    value: !0,
                                    control: (0, i.jsx)(r.Radio, {
                                      ...e('isActive', { required: 'This is required' })
                                    }),
                                    label: 'Active'
                                  }),
                                  (0, i.jsx)(r.FormControlLabel, {
                                    value: !1,
                                    control: (0, i.jsx)(r.Radio, {
                                      ...e('isActive', { required: 'This is required' })
                                    }),
                                    label: 'InActive'
                                  })
                                ]
                              })
                            })
                          ]
                        }),
                        (0, i.jsx)(r.DialogActions, {
                          sx: { pt: 0, display: 'flex', justifyContent: 'center' },
                          children: (0, i.jsxs)(r.Box, {
                            className: 'demo-space-x',
                            children: [
                              (0, i.jsx)(r.Button, {
                                size: 'large',
                                color: 'secondary',
                                variant: 'outlined',
                                onClick: () => {
                                  s({
                                    widgetType: '',
                                    widgetDescription: '',
                                    position: 0,
                                    defaultView: !0,
                                    validFrom: '',
                                    validTo: '',
                                    isActive: !0,
                                    linkUrl: ''
                                  }),
                                    a.push('/products')
                                },
                                children: 'Cancel'
                              }),
                              (0, i.jsx)(r.Button, {
                                size: 'large',
                                type: 'submit',
                                variant: 'contained',
                                children: 'Save Changes'
                              })
                            ]
                          })
                        })
                      ]
                    })
                  })
                })
              })
            ]
          })
        }),
      [n, e, s, a]
    )
  return (0, R.useMemo)(() => (0, i.jsx)(i.Fragment, { children: l }), [l])
}
var ae = Fe
0 &&
  (module.exports = {
    CoreAddUserrolePage,
    CoreEditUserrolePage,
    CoreUserroleActions,
    CoreUserrolePage,
    CoreUserroleReducer,
    CoreUserroleServices,
    ICoreUserroleTypes
  })
