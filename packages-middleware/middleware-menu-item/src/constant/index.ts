import { MENU_ITEM_PERIOD } from '@middleware/types';
import {
  MenuItemForm,
  VariantCategoryForm,
  VariantItemForm
} from 'src/pages/AddMenuItemPage';

export const effectiveDateOption = [
  {
    name: 'All Days',
    value: MENU_ITEM_PERIOD.ALL_DAYS
  },
  {
    name: 'Specific Day',
    value: MENU_ITEM_PERIOD.SPECIFIC_DAY
  },
  {
    name: 'Specific Time',
    value: MENU_ITEM_PERIOD.SPECIFIC_TIME
  }
];

export const defautlVariantItem: VariantItemForm = {
  variantName: '',
  variantPrice: 0,
  variantIdInternal: '',
  variantSequence: 0
};

export const defaultVariantCategory: VariantCategoryForm = {
  variantCategoryIdInternal: '',
  variantCategoryName: '',
  rulesSelectionMinQuantity: '',
  rulesSelectionMaxQuantity: '',
  rulesSelectionMinQuantityInternal: '',
  variantCategorySequence: '',
  isMenuItemPackage: false,
  listVariant: [defautlVariantItem]
};

export const defaultItemPackage: VariantCategoryForm = {
  variantCategoryIdInternal: '',
  variantCategoryName: '',
  rulesSelectionMinQuantity: '',
  rulesSelectionMaxQuantity: '',
  rulesSelectionMinQuantityInternal: '',
  variantCategorySequence: '',
  isMenuItemPackage: true,
  listVariant: [defautlVariantItem]
};

export const defaultMenuItem: MenuItemForm = {
  brand: null,
  brandName: '',
  menuItemName: '',
  menuItemInternalName: '',
  menuItemIdInternal: '',
  menuItemWeight: '',
  menuItemDesc: '',
  menuItemImage: '',
  menuItemSequence: '',
  cookingGroupId: '',
  menuItemPrice: undefined,
  isPermanentMenu: false,
  effectiveStartDate: '',
  effectiveEndDate: '',
  effectivePeriod: null,
  effectivePeriodStr: '',
  selectedSpecificDay: [],
  tempSelectedDay: [],
  tempStartTime: '',
  tempEndTime: '',
  selectedSpecificTime: [],
  avgProcessingTime1: '',
  avgProcessingTime2: '',
  avgProcessingTime3: '',
  isshownGojek: false,
  isshownGrab: false,
  isshownKds: false,
  listVariantCategory: [defaultVariantCategory]
};
