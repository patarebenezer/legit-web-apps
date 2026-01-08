import React, { FC, useMemo } from 'react'
import { Box, Grid, Typography } from '@mui/material'
import { useRouter } from 'next/router'
import { styled } from '@mui/material/styles'
import {
  PersonOutlineOutlined,
  AccountBoxOutlined,
  LocalOfferOutlined,
  Inventory2Outlined,
  WarehouseOutlined,
  WidgetsOutlined,
  LocationOnOutlined,
  ArchitectureOutlined,
  SoupKitchenOutlined,
  PeopleAltOutlined,
  FormatListNumbered
} from '@mui/icons-material'

const StyledIcon = {
  color: 'white',
  background: 'linear-gradient(180deg, #369DFB 39.8%, #5CBCFE 100%)',
  height: 42,
  width: 42,
  borderRadius: 42 / 2,
  padding: 5,
  marginBottom: '1rem'
}

const menus = [
  { icon: PersonOutlineOutlined, label: 'User', path: '/wms/user' },
  { icon: AccountBoxOutlined, label: 'User Role', path: '/wms/role' },
  { icon: LocalOfferOutlined, label: 'Product Code', path: '/wms/product-code' },
  { icon: Inventory2Outlined, label: 'Items', path: '/wms/items' },
  { icon: WarehouseOutlined, label: 'Warehouse', path: '/wms/warehouse' },
  { icon: WidgetsOutlined, label: 'Items Warehouse', path: '/wms/item-warehouse' },
  { icon: LocationOnOutlined, label: 'Stock Location', path: '/wms/stock-location' },
  { icon: ArchitectureOutlined, label: 'UOM', path: '/wms/uom' },
  { icon: SoupKitchenOutlined, label: 'Recipe', path: 'wms/recipe' },
  { icon: PeopleAltOutlined, label: 'Customer', path: '/wms/customer' },
  { icon: FormatListNumbered, label: 'Reason', path: '/wms/reason' }
]

const MainPage: FC<{}> = () => {
  const router = useRouter()
  const StyledBox = styled(Box)(({}) => ({
    height: '10rem',
    textAlign: 'center',
    background: 'white',
    borderRadius: '8px',
    boxShadow: '0px 2px 10px rgba(76, 78, 100, 0.22)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    transition: '150ms',
    ':hover': {
      cursor: 'pointer',
      background: '#EEE'
    }
  }))

  const RenderMain = useMemo(() => {
    return (
      <>
        <Grid container spacing={6} columns={{ xs: 16, sm: 18, md: 20 }}>
          {menus.map(({ icon: Icon, label, path }) => (
            <Grid item xs={2} sm={4} md={4}>
              <StyledBox onClick={path ? () => router.push(path) : undefined}>
                <Icon fontSize='large' style={StyledIcon} />
                <Typography textTransform='uppercase'>{label}</Typography>
              </StyledBox>
            </Grid>
          ))}
        </Grid>
      </>
    )
  }, [StyledBox, router])

  return RenderMain
}

export default MainPage
