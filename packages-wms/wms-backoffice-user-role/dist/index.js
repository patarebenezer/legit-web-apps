'use strict'
var Je = Object.create
var X = Object.defineProperty
var Xe = Object.getOwnPropertyDescriptor
var Ye = Object.getOwnPropertyNames
var Ze = Object.getPrototypeOf,
  je = Object.prototype.hasOwnProperty
var ge = (e, t) => {
    for (var c in t) X(e, c, { get: t[c], enumerable: !0 })
  },
  fe = (e, t, c, s) => {
    if ((t && typeof t == 'object') || typeof t == 'function')
      for (let f of Ye(t))
        !je.call(e, f) && f !== c && X(e, f, { get: () => t[f], enumerable: !(s = Xe(t, f)) || s.enumerable })
    return e
  }
var k = (e, t, c) => (
    (c = e != null ? Je(Ze(e)) : {}),
    fe(t || !e || !e.__esModule ? X(c, 'default', { value: e, enumerable: !0 }) : c, e)
  ),
  et = e => fe(X({}, '__esModule', { value: !0 }), e)
var At = {}
ge(At, {
  CoreAddUserrolePage: () => ze,
  CoreDetailUserrolePage: () => Ke,
  CoreEditUserrolePage: () => Ne,
  CoreUserroleActions: () => Ae,
  CoreUserrolePage: () => ke,
  CoreUserroleReducer: () => he,
  CoreUserroleServices: () => G,
  ICoreUserroleTypes: () => Re
})
module.exports = et(At)
var ye = require('@reduxjs/toolkit')
var tt = { filter: { group: '', status: '', search: '', limit: 20, page: 0 } },
  be = tt
var rt = (0, ye.createSlice)({
    name: 'BACKOFFICE-BRAND',
    initialState: be,
    reducers: { brandGetList: (e, t) => ({ ...e, filter: t.payload }) }
  }),
  { name: It, actions: Ae, reducer: he } = rt
var Re = {}
var G = {}
ge(G, {
  userRoleOnrequestAdd: () => oe,
  userRoleOnrequestDetail: () => ae,
  userRoleOnrequestGetList: () => se,
  userRoleOnrequestGetListAccess: () => ne,
  userRoleOnrequestUpdate: () => ie
})
var D = k(require('@backoffice/utils')),
  se = async e =>
    await D.HttpClient.get('/api/v1/role', {
      params: {
        limit: e.limit,
        pageIndex: e.pageIndex,
        ...(e.orderBy ? { orderBy: e.orderBy } : {}),
        ...(e.sortBy ? { sortBy: e.sortBy } : {}),
        ...(e.status ? { status: e.status } : {})
      }
    }),
  oe = async e => {
    try {
      return await D.HttpClient.post('/api/v1/role', e)
    } catch (t) {
      console.log('error>userRoleOnrequestAdd', t)
    }
  },
  ae = async e => await D.HttpClient.get(`/api/v1/role/${e}`),
  ie = async (e, t) => await D.HttpClient.put(`/api/v1/role/${t}`, e),
  ne = async () => await D.HttpClient.get('/api/v1/access/all')
var M = require('react'),
  Ue = k(require('material-react-table'))
var Ce = require('@tanstack/react-query')
var st = e => {
    let { userRoleId: t } = e
    return (0, Ce.useQuery)(
      ['wms-user-role-detail', t],
      async () => {
        let { data: s } = await ae(t)
        return s
      },
      { enabled: Boolean(t) }
    )
  },
  z = st
var Ie = require('@tanstack/react-query')
var ot = () => (0, Ie.useMutation)(async t => await oe(t)),
  le = ot
var xe = require('@tanstack/react-query')
var at = e => {
    let { userRoleId: t } = e
    return (0, xe.useMutation)(async s => await ie(s, t))
  },
  ce = at
var ve = require('@tanstack/react-query')
var it = e => {
    let { columnFilters: t, pagination: c, sorting: s } = e
    return (0, ve.useQuery)(
      ['wms-user-role-list-table-data', t, c.pageIndex, c.pageSize, s],
      async () => {
        let A = {
            orderBy: 'createdAt',
            sortBy: 'desc',
            limit: c.pageSize,
            pageIndex: c.pageIndex,
            status: t.find(T => T.id === 'status')?.value
          },
          { data: I } = await se(A)
        return I
      },
      { keepPreviousData: !0 }
    )
  },
  de = it
var we = require('@tanstack/react-query')
var nt = () =>
    (0, we.useQuery)(['wms-user-role-list-access'], async () => {
      let { data: t } = await ne()
      return t
    }),
  V = nt
var U = require('@mui/material'),
  Be = require('next/router'),
  ue = k(require('next/link'))
var Y = require('@mui/icons-material'),
  P = require('@mui/material'),
  F = require('react/jsx-runtime'),
  lt = (e, t, c) => [
    { header: 'No', Cell: ({ row: s }) => s.index + 1 + t * c, size: 10 },
    {
      header: 'Action',
      Cell: ({ row: s }) =>
        (0, F.jsxs)(P.Box, {
          sx: { display: 'flex', alignItems: 'center' },
          children: [
            (0, F.jsx)(P.Tooltip, {
              title: 'View Details',
              children: (0, F.jsx)(P.IconButton, {
                size: 'large',
                onClick: () => {
                  e(s.original, 'detail')
                },
                children: (0, F.jsx)(Y.RemoveRedEyeOutlined, {})
              })
            }),
            (0, F.jsx)(P.Tooltip, {
              title: 'Edit User Role',
              children: (0, F.jsx)(P.Box, {
                children: (0, F.jsx)(P.IconButton, {
                  size: 'large',
                  onClick: () => {
                    e(s.original, 'edit')
                  },
                  children: (0, F.jsx)(Y.EditOutlined, {})
                })
              })
            })
          ]
        })
    },
    { accessorKey: 'name', header: 'User Role' },
    {
      id: 'status',
      accessorFn: s => (s.isActive ? 'Active' : 'Inactive'),
      header: 'Status',
      filterFn: 'equals',
      filterVariant: 'select',
      filterSelectOptions: [
        { text: 'Active', value: 'ACTIVE' },
        { text: 'Inactive', value: 'INACTIVE' }
      ]
    }
  ],
  Se = lt
var Te = require('@mui/icons-material'),
  C = require('react/jsx-runtime'),
  ct = [
    (0, C.jsx)(ue.default, {
      passHref: !0,
      href: '/',
      color: 'error',
      children: (0, C.jsx)(U.Typography, { sx: { cursor: 'pointer' }, children: 'Home' }, '1')
    }),
    (0, C.jsx)(ue.default, {
      passHref: !0,
      href: '/wms/role',
      children: (0, C.jsx)(U.Typography, { sx: { cursor: 'pointer' }, children: 'Master' }, '2')
    }),
    (0, C.jsx)(U.Typography, { fontWeight: '600', children: 'User Role' }, '3')
  ],
  dt = () => {
    let e = (0, Be.useRouter)(),
      [t, c] = (0, M.useState)([]),
      [s, f] = (0, M.useState)([]),
      [A, I] = (0, M.useState)({ pageIndex: 0, pageSize: 10 }),
      T = de({ columnFilters: t, pagination: A, sorting: s }),
      { data: B, isError: w, isFetching: S, isLoading: x } = T,
      L = (0, M.useCallback)(h => {
        I(h)
      }, []),
      m = (0, M.useCallback)(
        (h, r) => {
          e.push(`/wms/role/${r}/${h.id}`)
        },
        [e]
      )
    return (0, M.useMemo)(
      () =>
        (0, C.jsx)(C.Fragment, {
          children: (0, C.jsxs)(U.Stack, {
            spacing: 5,
            children: [
              (0, C.jsx)(U.Breadcrumbs, {
                separator: (0, C.jsx)(Te.NavigateNext, { fontSize: 'small' }),
                'aria-label': 'breadcrumb',
                children: ct
              }),
              (0, C.jsxs)(U.Card, {
                children: [
                  (0, C.jsx)(U.CardHeader, {
                    title: 'User Role',
                    action: (0, C.jsx)(U.Button, {
                      color: 'primary',
                      onClick: () => e.push('/wms/role/add'),
                      variant: 'contained',
                      children: 'Add New'
                    })
                  }),
                  (0, C.jsx)(Ue.default, {
                    columns: Se(m, A.pageIndex, A.pageSize),
                    data: B?.data ?? [],
                    rowNumberMode: 'static',
                    initialState: { showColumnFilters: !0, density: 'compact' },
                    manualPagination: !0,
                    manualSorting: !0,
                    enableSorting: !1,
                    enableTopToolbar: !1,
                    enableColumnActions: !1,
                    enableStickyHeader: !0,
                    enableStickyFooter: !0,
                    muiTableBodyRowProps: () => ({ sx: { backgroundColor: '#FFFFFF', cursor: 'pointer' } }),
                    muiTableHeadRowProps: () => ({ sx: { backgroundColor: '#F5F5F7' } }),
                    muiToolbarAlertBannerProps: w ? { color: 'error', children: 'Error loading data' } : void 0,
                    onColumnFiltersChange: h => {
                      c(h), I(r => ({ ...r, pageIndex: 0 }))
                    },
                    onPaginationChange: L,
                    onSortingChange: f,
                    positionToolbarAlertBanner: 'bottom',
                    rowCount: B?.total ?? 0,
                    state: { isLoading: x, pagination: A, showAlertBanner: w, showProgressBars: S, sorting: s },
                    muiTableContainerProps: { sx: { maxHeight: '600px' } }
                  })
                ]
              })
            ]
          })
        }),
      [m, B?.data, B?.total, w, L, x, A, S, s, e]
    )
  },
  ke = dt
var O = require('react'),
  d = require('@mui/material'),
  $ = require('react-hook-form'),
  Fe = require('next/router'),
  Pe = k(require('@mui/material/Autocomplete')),
  _ = require('lodash'),
  Me = require('@mui/x-data-grid')
var H = require('@mui/material'),
  W = require('react/jsx-runtime'),
  ut = (e, t) => [
    { field: 'no', headerName: 'No', maxWidth: 100, sortable: !1 },
    { field: 'name', flex: 0.1, headerName: 'Features', sortable: !1 },
    {
      field: 'View',
      headerName: 'view',
      width: 200,
      headerAlign: 'center',
      align: 'center',
      renderCell: ({ row: s }) =>
        (0, W.jsx)(H.Box, {
          children: (0, W.jsx)(H.Checkbox, {
            checked: s?.isView,
            color: 'success',
            onChange: ({ target: { checked: f } }) => e(f, 'view', s),
            disabled: t === 'detail'
          })
        }),
      filterable: !1,
      sortable: !1
    },
    {
      field: 'manage',
      headerName: 'Manage',
      width: 200,
      headerAlign: 'center',
      align: 'center',
      renderCell: ({ row: s }) =>
        (0, W.jsx)(H.Box, {
          children: (0, W.jsx)(H.Checkbox, {
            color: 'success',
            checked: s?.isManage,
            onChange: ({ target: { checked: f } }) => {
              e(f, 'manage', s)
            },
            disabled: t === 'detail'
          })
        }),
      sortable: !1
    }
  ],
  q = ut
var Le = require('wms-backoffice/src/hooks/useStore'),
  Ge = k(require('@backoffice/utils')),
  Z = k(require('next/link')),
  Ve = require('@mui/icons-material'),
  o = require('react/jsx-runtime'),
  mt = [
    (0, o.jsx)(Z.default, {
      passHref: !0,
      href: '/',
      color: 'error',
      children: (0, o.jsx)(d.Typography, { sx: { cursor: 'pointer' }, children: 'Home' }, '1')
    }),
    (0, o.jsx)(Z.default, {
      passHref: !0,
      href: '/wms/role',
      children: (0, o.jsx)(d.Typography, { sx: { cursor: 'pointer' }, children: 'Master' }, '2')
    }),
    (0, o.jsx)(Z.default, {
      passHref: !0,
      href: '/wms/role',
      children: (0, o.jsx)(d.Typography, { sx: { cursor: 'pointer' }, children: 'User Role' }, '2')
    }),
    (0, o.jsx)(d.Typography, { fontWeight: '600', children: 'Edit User Role' }, '3')
  ],
  me = [
    { label: 'Active', value: !0 },
    { label: 'Inactive', value: !1 }
  ],
  pt = e => {
    let { userRoleId: t } = e,
      c = (0, Fe.useRouter)(),
      s = (0, Le.useAppDispatch)(),
      [f, A] = (0, O.useState)([]),
      { data: I, isSuccess: T } = z({ userRoleId: t }),
      { data: B, isSuccess: w } = V(),
      S = ce({ userRoleId: t }),
      {
        control: x,
        reset: L,
        formState: { errors: m },
        setValue: b,
        handleSubmit: h
      } = (0, $.useForm)({ defaultValues: { isActive: null, name: '', roleAccesses: [] } })
    ;(0, O.useEffect)(() => {
      if (
        T &&
        w &&
        (b('name', I?.data?.name),
        b('isActive', me[me.findIndex(n => n.value === I?.data?.isActive)]),
        I?.data?.roleAccesses?.length)
      ) {
        let n = B?.data?.map((l, R) => {
          let y = I?.data?.roleAccesses?.find(v => v.accessId === l.id)
          return y
            ? { id: l.id, name: l.name, no: R + 1, isView: y.isView, isManage: y.isManage }
            : { id: l.id, name: l.name, no: R + 1, isView: !1, isManage: !1 }
        })
        n &&
          (A([...n]),
          b(
            'roleAccesses',
            n?.filter(l => {
              if (l.isManage || l.isView) return l
            })
          ))
      }
    }, [T, w, I, b])
    let r = (n, l, R) => {
        let y = f?.findIndex(E => E.id === R.id),
          v = [...f]
        switch (l) {
          case 'view':
            y >= 0 &&
              (v[y].isManage && !n ? (v[y] = { ...v[y], isView: n, isManage: n }) : (v[y] = { ...v[y], isView: n }),
              A(v))
            break
          case 'manage':
            y >= 0 &&
              (v[y].isView && !n ? (v[y] = { ...v[y], isManage: n }) : (v[y] = { ...v[y], isView: n, isManage: n }),
              A(v))
            break
          default:
            break
        }
        b(
          'roleAccesses',
          v.filter(E => {
            if (E.isView || E.isManage) return E
          })
        )
      },
      i = (0, O.useCallback)(
        n => {
          try {
            S.mutate(
              {
                id: t,
                name: n.name,
                isActive: n.isActive?.value ?? null,
                roleAccesses: n.roleAccesses.map(l => ({ accessId: l.id, isView: l.isView, isManage: l.isManage }))
              },
              {
                onSuccess(l) {
                  l &&
                    (c.push('/wms/role'),
                    s(Ge.utilActions.UtilsShowAlert({ type: 'success', msg: 'Role Successfully Edited' })))
                },
                onError(l) {
                  console.log('err>>response>>submit', l)
                }
              }
            )
          } catch (l) {
            console.log('err>>response>>submit', l)
          }
        },
        [s, t, S, c]
      )
    return (0, o.jsx)(o.Fragment, {
      children: (0, o.jsxs)(d.Stack, {
        spacing: 5,
        children: [
          (0, o.jsx)(d.Breadcrumbs, {
            separator: (0, o.jsx)(Ve.NavigateNext, { fontSize: 'small' }),
            'aria-label': 'breadcrumb',
            children: mt
          }),
          (0, o.jsxs)(d.Card, {
            sx: { mt: 5 },
            children: [
              (0, o.jsxs)(d.Grid, {
                container: !0,
                justifyContent: 'space-between',
                children: [
                  (0, o.jsx)(d.Grid, {
                    item: !0,
                    children: (0, o.jsx)(d.CardHeader, {
                      title: 'Edit User Role',
                      titleTypographyProps: { variant: 'h6' }
                    })
                  }),
                  (0, o.jsx)(d.Grid, {
                    item: !0,
                    padding: '20px',
                    children: (0, o.jsx)(d.Button, {
                      size: 'large',
                      color: 'primary',
                      variant: 'text',
                      onClick: () => {
                        L({ name: '', isActive: null, roleAccesses: [] }), c.push('/wms/role')
                      },
                      children: 'Cancel'
                    })
                  })
                ]
              }),
              (0, o.jsx)(d.CardContent, {
                children: (0, o.jsxs)('form', {
                  onSubmit: h(i),
                  children: [
                    (0, o.jsxs)(d.Grid, {
                      container: !0,
                      spacing: 5,
                      sx: { mb: 5 },
                      children: [
                        (0, o.jsx)(d.Grid, {
                          item: !0,
                          xs: 12,
                          md: 6,
                          children: (0, o.jsx)($.Controller, {
                            control: x,
                            name: 'name',
                            rules: { required: !0 },
                            render: ({ field: n }) =>
                              (0, o.jsx)(d.TextField, {
                                ...n,
                                className: 'form-control',
                                placeholder: 'Choose Role Nam',
                                label: 'Role Name',
                                error: Boolean((0, _.get)(m, 'name', null)),
                                helperText: (0, _.get)(m, 'name.message', void 0),
                                fullWidth: !0
                              })
                          })
                        }),
                        (0, o.jsx)(d.Grid, {
                          item: !0,
                          xs: 12,
                          md: 6,
                          children: (0, o.jsx)($.Controller, {
                            control: x,
                            name: 'isActive',
                            rules: { required: 'This is required.' },
                            render: ({ field: { onChange: n, ...l } }) =>
                              (0, o.jsx)(Pe.default, {
                                ...l,
                                disablePortal: !0,
                                options: me || [],
                                onChange: (R, y) => n(y),
                                isOptionEqualToValue: (R, y) => R.label === y.label,
                                renderInput: R =>
                                  (0, o.jsx)(d.TextField, {
                                    ...R,
                                    className: 'form-control',
                                    placeholder: 'Choose Status',
                                    label: 'Status',
                                    error: Boolean((0, _.get)(m, 'isActive', null)),
                                    helperText: (0, _.get)(m, 'isActive.message', void 0)
                                  })
                              })
                          })
                        })
                      ]
                    }),
                    (0, o.jsx)(d.Typography, { variant: 'body2', sx: { mb: 5 }, children: 'Module Access' }),
                    (0, o.jsx)(d.Box, {
                      children: (0, o.jsx)(Me.DataGrid, {
                        rows: f || [],
                        columns: q(r),
                        autoHeight: !0,
                        disableSelectionOnClick: !0,
                        hideFooterSelectedRowCount: !0,
                        hideFooterPagination: !0,
                        disableColumnMenu: !0,
                        disableColumnFilter: !0
                      })
                    }),
                    (0, o.jsx)(d.Button, {
                      type: 'submit',
                      size: 'large',
                      variant: 'contained',
                      sx: { display: 'block', ml: 'auto' },
                      children: 'Submit'
                    })
                  ]
                })
              })
            ]
          })
        ]
      })
    })
  },
  Ne = pt
var N = require('react'),
  g = require('@mui/material'),
  ee = require('react-hook-form'),
  De = require('next/router'),
  Q = require('lodash'),
  He = require('@mui/x-data-grid')
var qe = require('wms-backoffice/src/hooks/useStore'),
  Oe = k(require('@backoffice/utils')),
  j = k(require('next/link'))
var Ee = require('@mui/icons-material'),
  p = require('react/jsx-runtime'),
  gt = [
    (0, p.jsx)(j.default, {
      passHref: !0,
      href: '/',
      color: 'error',
      children: (0, p.jsx)(g.Typography, { sx: { cursor: 'pointer' }, children: 'Home' }, '1')
    }),
    (0, p.jsx)(j.default, {
      passHref: !0,
      href: '/wms/role',
      children: (0, p.jsx)(g.Typography, { sx: { cursor: 'pointer' }, children: 'Master' }, '2')
    }),
    (0, p.jsx)(j.default, {
      passHref: !0,
      href: '/wms/role',
      children: (0, p.jsx)(g.Typography, { sx: { cursor: 'pointer' }, children: 'User Role' }, '2')
    }),
    (0, p.jsx)(g.Typography, { fontWeight: '600', children: 'Add User Role' }, '3')
  ],
  ft = e => {
    let { dynamicRoute: t } = e,
      c = (0, De.useRouter)(),
      s = le(),
      f = (0, qe.useAppDispatch)(),
      {
        control: A,
        register: I,
        setValue: T,
        handleSubmit: B,
        formState: { errors: w }
      } = (0, ee.useForm)({ defaultValues: { isActive: null, name: null, roleAccesses: [] } }),
      [S, x] = (0, N.useState)([]),
      { data: L, isSuccess: m } = V(),
      b = (r, i, n) => {
        let l = S?.findIndex(y => y.id === n.id),
          R = [...S]
        switch (i) {
          case 'view':
            l >= 0 && ((R[l] = { ...R[l], isView: r }), x(R))
            break
          case 'manage':
            l >= 0 && ((R[l] = { ...R[l], isManage: r, isView: !!r }), x(R))
            break
          default:
            break
        }
        T('roleAccesses', R)
      },
      h = (0, N.useCallback)(
        r => {
          try {
            s.mutate(
              {
                name: r.name,
                isActive: r.isActive?.value ?? null,
                roleAccesses: r.roleAccesses.map(i => ({ accessId: i.id, isView: i.isView, isManage: i.isManage }))
              },
              {
                onSuccess(i) {
                  i &&
                    (c.push('/wms/role'),
                    f(Oe.utilActions.UtilsShowAlert({ type: 'success', msg: 'Role Successfully Added' })))
                },
                onError(i) {
                  console.log('err>>response>>submit', i)
                }
              }
            )
          } catch (i) {
            console.log('err>>response>>submit', i)
          }
        },
        [f, s, c]
      )
    return (
      (0, N.useEffect)(() => {
        m && x(L?.data?.map((r, i) => ({ ...r, no: i + 1, isView: !1, isManage: !1 })))
      }, [m, L?.data]),
      (0, N.useEffect)(() => {
        t !== 'add' && c.replace('/')
      }),
      (0, p.jsx)(p.Fragment, {
        children: (0, p.jsxs)(g.Stack, {
          spacing: 5,
          children: [
            (0, p.jsx)(g.Breadcrumbs, {
              separator: (0, p.jsx)(Ee.NavigateNext, { fontSize: 'small' }),
              'aria-label': 'breadcrumb',
              children: gt
            }),
            (0, p.jsxs)(g.Card, {
              sx: { mt: 5 },
              children: [
                (0, p.jsx)(g.CardHeader, {
                  title: 'Add New User Role',
                  action: (0, p.jsx)(g.Button, { onClick: () => c.back(), children: 'Cancel' })
                }),
                (0, p.jsx)(g.CardContent, {
                  children: (0, p.jsxs)('form', {
                    onSubmit: B(h),
                    children: [
                      (0, p.jsxs)(g.Grid, {
                        container: !0,
                        spacing: 5,
                        sx: { mb: 5 },
                        children: [
                          (0, p.jsx)(g.Grid, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            children: (0, p.jsx)(g.TextField, {
                              ...I('name', { required: 'This is required.' }),
                              className: 'form-control',
                              label: 'User Role',
                              placeholder: 'Enter User Role Name',
                              fullWidth: !0,
                              error: Boolean((0, Q.get)(w, 'name', null)),
                              helperText: (0, Q.get)(w, 'name.message', void 0)
                            })
                          }),
                          (0, p.jsx)(g.Grid, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            children: (0, p.jsx)(ee.Controller, {
                              control: A,
                              name: 'isActive',
                              rules: { required: 'This is required' },
                              render: ({ field: { onChange: r, ...i } }) =>
                                (0, p.jsx)(g.Autocomplete, {
                                  ...i,
                                  disablePortal: !0,
                                  fullWidth: !0,
                                  options: [
                                    { label: 'Active', value: !0 },
                                    { label: 'Inactive', value: !1 }
                                  ],
                                  onChange: (n, l) => r(l),
                                  renderInput: n =>
                                    (0, p.jsx)(g.TextField, {
                                      ...n,
                                      fullWidth: !0,
                                      className: 'form-control',
                                      placeholder: 'Choose Status',
                                      label: 'Status',
                                      error: Boolean((0, Q.get)(w, 'isActive', null)),
                                      helperText: (0, Q.get)(w, 'isActive.message', void 0)
                                    })
                                })
                            })
                          })
                        ]
                      }),
                      (0, p.jsx)(He.DataGrid, {
                        rows: S || [],
                        columns: q(b),
                        autoHeight: !0,
                        disableSelectionOnClick: !0,
                        hideFooterSelectedRowCount: !0,
                        hideFooterPagination: !0,
                        disableColumnMenu: !0,
                        disableColumnFilter: !0
                      }),
                      (0, p.jsx)(g.Button, {
                        type: 'submit',
                        size: 'large',
                        variant: 'contained',
                        sx: { display: 'block', ml: 'auto' },
                        children: 'Submit'
                      })
                    ]
                  })
                })
              ]
            })
          ]
        })
      })
    )
  },
  ze = ft
var re = require('react'),
  u = require('@mui/material'),
  J = require('react-hook-form'),
  We = require('next/router'),
  _e = k(require('@mui/material/Autocomplete')),
  K = require('lodash'),
  $e = require('@mui/x-data-grid')
var te = k(require('next/link')),
  Qe = require('@mui/icons-material'),
  a = require('react/jsx-runtime'),
  bt = [
    (0, a.jsx)(te.default, {
      passHref: !0,
      href: '/',
      color: 'error',
      children: (0, a.jsx)(u.Typography, { sx: { cursor: 'pointer' }, children: 'Home' }, '1')
    }),
    (0, a.jsx)(te.default, {
      passHref: !0,
      href: '/wms/role',
      children: (0, a.jsx)(u.Typography, { sx: { cursor: 'pointer' }, children: 'Master' }, '2')
    }),
    (0, a.jsx)(te.default, {
      passHref: !0,
      href: '/wms/role',
      children: (0, a.jsx)(u.Typography, { sx: { cursor: 'pointer' }, children: 'User Role' }, '2')
    }),
    (0, a.jsx)(u.Typography, { fontWeight: '600', children: 'Detail User Role' }, '3')
  ],
  pe = [
    { label: 'Active', value: !0 },
    { label: 'Inactive', value: !1 }
  ],
  yt = e => {
    let { userRoleId: t } = e,
      c = (0, We.useRouter)(),
      [s, f] = (0, re.useState)([]),
      { data: A, isSuccess: I } = z({ userRoleId: t }),
      { data: T, isSuccess: B } = V(),
      {
        control: w,
        formState: { errors: S },
        setValue: x
      } = (0, J.useForm)({ defaultValues: { isActive: null, name: '', roleAccesses: [] } })
    return (
      (0, re.useEffect)(() => {
        if (
          I &&
          B &&
          (x('name', A?.data?.name),
          x('isActive', pe[pe.findIndex(m => m.value === A?.data?.isActive)]),
          A?.data?.roleAccesses?.length)
        ) {
          let m = T?.data?.map((b, h) => {
            let r = A?.data?.roleAccesses?.find(i => i.accessId === b.id)
            return r
              ? { id: b.id, name: b.name, no: h + 1, isView: r.isView, isManage: r.isManage }
              : { id: b.id, name: b.name, no: h + 1, isView: !1, isManage: !1 }
          })
          m &&
            (f([...m]),
            x(
              'roleAccesses',
              m?.filter(b => {
                if (b.isManage || b.isView) return b
              })
            ))
        }
      }, [I, B, A, x]),
      (0, a.jsx)(a.Fragment, {
        children: (0, a.jsxs)(u.Stack, {
          spacing: 5,
          children: [
            (0, a.jsx)(u.Breadcrumbs, {
              separator: (0, a.jsx)(Qe.NavigateNext, { fontSize: 'small' }),
              'aria-label': 'breadcrumb',
              children: bt
            }),
            (0, a.jsxs)(u.Card, {
              sx: { mt: 5 },
              children: [
                (0, a.jsxs)(u.Grid, {
                  container: !0,
                  justifyContent: 'space-between',
                  children: [
                    (0, a.jsx)(u.Grid, {
                      item: !0,
                      children: (0, a.jsx)(u.CardHeader, {
                        title: 'Detail User Role',
                        titleTypographyProps: { variant: 'h6' }
                      })
                    }),
                    (0, a.jsx)(u.Grid, {
                      item: !0,
                      padding: '20px',
                      children: (0, a.jsx)(u.Button, {
                        size: 'large',
                        color: 'primary',
                        variant: 'text',
                        onClick: () => c.back(),
                        children: 'Back'
                      })
                    })
                  ]
                }),
                (0, a.jsx)(u.CardContent, {
                  children: (0, a.jsxs)('form', {
                    children: [
                      (0, a.jsxs)(u.Grid, {
                        container: !0,
                        spacing: 5,
                        sx: { mb: 5 },
                        children: [
                          (0, a.jsx)(u.Grid, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            children: (0, a.jsx)(J.Controller, {
                              control: w,
                              name: 'name',
                              rules: { required: !0 },
                              render: ({ field: m }) =>
                                (0, a.jsx)(u.TextField, {
                                  ...m,
                                  className: 'form-control',
                                  placeholder: 'Choose Role Nam',
                                  label: 'Role Name',
                                  error: Boolean((0, K.get)(S, 'name', null)),
                                  helperText: (0, K.get)(S, 'name.message', void 0),
                                  fullWidth: !0,
                                  disabled: !0
                                })
                            })
                          }),
                          (0, a.jsx)(u.Grid, {
                            item: !0,
                            xs: 12,
                            md: 6,
                            children: (0, a.jsx)(J.Controller, {
                              control: w,
                              name: 'isActive',
                              rules: { required: 'This is required.' },
                              render: ({ field: { onChange: m, ...b } }) =>
                                (0, a.jsx)(_e.default, {
                                  ...b,
                                  disablePortal: !0,
                                  options: pe || [],
                                  onChange: (h, r) => m(r),
                                  isOptionEqualToValue: (h, r) => h.label === r.label,
                                  disabled: !0,
                                  renderInput: h =>
                                    (0, a.jsx)(u.TextField, {
                                      ...h,
                                      className: 'form-control',
                                      placeholder: 'Choose Status',
                                      label: 'Status',
                                      error: Boolean((0, K.get)(S, 'isActive', null)),
                                      helperText: (0, K.get)(S, 'isActive.message', void 0)
                                    })
                                })
                            })
                          })
                        ]
                      }),
                      (0, a.jsx)(u.Typography, { variant: 'body2', sx: { mb: 5 }, children: 'Module Access' }),
                      (0, a.jsx)(u.Box, {
                        children: (0, a.jsx)($e.DataGrid, {
                          rows: s || [],
                          columns: q((m, b, h) => {
                            let r = s?.findIndex(n => n.id === h.id),
                              i = [...s]
                            switch (b) {
                              case 'view':
                                r >= 0 &&
                                  (i[r].isManage && !m
                                    ? (i[r] = { ...i[r], isView: m, isManage: m })
                                    : (i[r] = { ...i[r], isView: m }),
                                  f(i))
                                break
                              case 'manage':
                                r >= 0 &&
                                  (i[r].isView && !m
                                    ? (i[r] = { ...i[r], isManage: m })
                                    : (i[r] = { ...i[r], isView: m, isManage: m }),
                                  f(i))
                                break
                              default:
                                break
                            }
                            x(
                              'roleAccesses',
                              i.filter(n => {
                                if (n.isView || n.isManage) return n
                              })
                            )
                          }, 'detail'),
                          autoHeight: !0,
                          disableSelectionOnClick: !0,
                          hideFooterSelectedRowCount: !0,
                          hideFooterPagination: !0,
                          disableColumnMenu: !0,
                          disableColumnFilter: !0
                        })
                      })
                    ]
                  })
                })
              ]
            })
          ]
        })
      })
    )
  },
  Ke = yt
0 &&
  (module.exports = {
    CoreAddUserrolePage,
    CoreDetailUserrolePage,
    CoreEditUserrolePage,
    CoreUserroleActions,
    CoreUserrolePage,
    CoreUserroleReducer,
    CoreUserroleServices,
    ICoreUserroleTypes
  })
