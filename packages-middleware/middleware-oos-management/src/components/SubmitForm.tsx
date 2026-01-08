import { CustomChip } from '@middleware/components';
import { Circle, Fastfood } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  Typography
} from '@mui/material';
import React, { useCallback, useMemo } from 'react';
import { MenuType, VariantType } from 'src/pages/oos-setting/OOSSettingPage';

type SubmitFormProps = {
  listMenu: MenuType[];
  setListMenu: (value: MenuType[]) => void;
  listVariant: VariantType[];
  setListVariant: (value: VariantType[]) => void;
  statusChecked: boolean | null;
  isAnyMenuChecked: boolean;
  isAnyVariantChecked: boolean;
  listCategory: string[];
  selectedCategory: string | null;
  setSelectedCategory: (value: string | null) => void;
  handleSubmit: (event: React.FormEvent<HTMLFormElement>) => void;
  reason: string;
  setReason: (value: string) => void;
};

const SubmitForm = (props: SubmitFormProps) => {
  const {
    listMenu,
    setListMenu,
    listVariant,
    setListVariant,
    statusChecked,
    isAnyMenuChecked,
    isAnyVariantChecked,
    listCategory,
    selectedCategory,
    setSelectedCategory,
    reason,
    setReason,
    handleSubmit
  } = props;

  const selectedMenu = listMenu.filter(e => e.isChecked);
  const selectedVariant = listVariant.filter(e => e.isChecked);

  const removeAllMenu = useCallback(() => {
    setListMenu(listMenu.map(item => ({ ...item, isChecked: false })));
  }, [listMenu, setListMenu]);

  const removeMenu = useCallback(
    (menuId: number) => {
      const temp = [...listMenu];
      const index = temp.findIndex(e => e.menuItemId === menuId);
      temp[index].isChecked = false;
      setListMenu(temp);
    },
    [listMenu, setListMenu]
  );

  const removeAllVariant = useCallback(() => {
    setListVariant(listVariant.map(item => ({ ...item, isChecked: false })));
  }, [listVariant, setListVariant]);

  const removeVariant = useCallback(
    (variantId: string) => {
      const temp = [...listVariant];
      const index = temp.findIndex(e => e.variantGroupId === variantId);
      temp[index].isChecked = false;
      setListVariant(temp);
    },
    [listVariant, setListVariant]
  );

  const renderForm = useMemo(
    () => (
      <form onSubmit={handleSubmit}>
        <CardContent sx={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <Typography sx={{ fontWeight: 'bold' }}>
            {`Buat stok menjadi ${
              statusChecked ? 'tidak tersedia' : 'tersedia'
            }`}
          </Typography>
          {isAnyMenuChecked && (
            <Box
              sx={{
                p: 5,
                border: 1,
                borderRadius: 2,
                borderColor: '#DDDDDD'
              }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                <Typography sx={{ fontWeight: 'bold' }}>Menu</Typography>
                <Button size="small" color="error" onClick={removeAllMenu}>
                  Hapus Semua
                </Button>
              </Box>
              <Box sx={{ pt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {selectedMenu.map(e => (
                  <CustomChip
                    key={e.menuItemId}
                    label={e.menuItemName}
                    customColor="primary"
                    onDelete={() => removeMenu(e.menuItemId)}
                  />
                ))}
              </Box>
            </Box>
          )}
          {isAnyVariantChecked && (
            <Box
              sx={{
                p: 5,
                border: 1,
                borderRadius: 2,
                borderColor: '#DDDDDD'
              }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                <Typography sx={{ fontWeight: 'bold' }}>Variant</Typography>
                <Button size="small" color="error" onClick={removeAllVariant}>
                  Hapus Semua
                </Button>
              </Box>
              <Box sx={{ pt: 2, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                {selectedVariant.map(e => (
                  <CustomChip
                    key={e.variantGroupId}
                    label={e.variantName}
                    customColor="primary"
                    onDelete={() => removeVariant(e.variantGroupId)}
                  />
                ))}
              </Box>
            </Box>
          )}
          {statusChecked && (
            <>
              <Autocomplete
                value={selectedCategory}
                options={listCategory}
                onChange={(_, value) => setSelectedCategory(value)}
                id="category"
                getOptionLabel={option => option}
                isOptionEqualToValue={(option, value) => option === value}
                renderInput={params => (
                  <TextField {...params} label="Alasan" required />
                )}
              />
              <TextField
                id="note"
                multiline
                rows={4}
                value={reason}
                label="Catatan"
                onChange={e => setReason(e.target.value)}
                required
                fullWidth
              />
            </>
          )}
          <Button type="submit" variant="contained" sx={{ alignSelf: 'end' }}>
            Submit
          </Button>
        </CardContent>
      </form>
    ),
    [
      handleSubmit,
      isAnyMenuChecked,
      isAnyVariantChecked,
      listCategory,
      reason,
      removeAllMenu,
      removeAllVariant,
      removeMenu,
      removeVariant,
      selectedCategory,
      selectedMenu,
      selectedVariant,
      setReason,
      setSelectedCategory,
      statusChecked
    ]
  );

  const renderNoSelected = useMemo(
    () => (
      <CardContent>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 5,
            justifyContent: 'center',
            alignItems: 'center',
            p: 5,
            border: 1,
            borderRadius: 2,
            borderColor: '#DDDDDD'
          }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              bgcolor: '#E9E9EC',
              height: 100,
              width: 100,
              borderRadius: '100%'
            }}>
            <Fastfood sx={{ color: '#C1C1C9', height: 40, width: 40 }} />
          </Box>
          <Typography>Belum ada item terpilih</Typography>
        </Box>
        <Box sx={{ mt: 5, bgcolor: '#FFF6E5', borderRadius: 2, p: 4 }}>
          <Typography color="#E4A324">
            Pilih menu dan variant dengan mencentang item di dalam list.
          </Typography>
          <List>
            <ListItem>
              <ListItemIcon>
                <Circle sx={{ color: '#E4A324', width: 8, height: 8 }} />
              </ListItemIcon>
              <ListItemText
                primary="Pilih item dengan status aktif untuk melanjutkan ke perubahan status menjadi tidak tersedia."
                primaryTypographyProps={{ color: '#E4A324', fontSize: 14 }}
              />
            </ListItem>
            <ListItem>
              <ListItemIcon>
                <Circle sx={{ color: '#E4A324', width: 8, height: 8 }} />
              </ListItemIcon>
              <ListItemText
                primary="Pilih item dengan status nonaktif untuk melanjutkan ke perubahan status menjadi tersedia."
                primaryTypographyProps={{ color: '#E4A324', fontSize: 14 }}
              />
            </ListItem>
          </List>
        </Box>
      </CardContent>
    ),
    []
  );

  const renderMain = useMemo(
    () => (
      <Card>
        {isAnyMenuChecked || isAnyVariantChecked
          ? renderForm
          : renderNoSelected}
      </Card>
    ),
    [isAnyMenuChecked, isAnyVariantChecked, renderForm, renderNoSelected]
  );

  return renderMain;
};

export default SubmitForm;
