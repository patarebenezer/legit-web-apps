const filterSubstitute = (substitute: any) => {
  const result = []

  for (const item of substitute) {
    if (Object.values(item).every((value: any) => Boolean(value) || !isNaN(value))) {
      result.push({
        masterProductId: item.masterProductId.toString(),
        qty: item.qtyUnit,
        scrapFactor: item.scrapFactor,
        seq: result.length + 1
      })
    }
  }

  return result
}

const formatPackagingDetail = (packagingDetail: any) => {
  return packagingDetail.map((item: any) => ({
    masterProductId: item.product.masterProductId.toString(),
    qty: item.qtyUnit,
    scrapFactor: item.scrapFactor,
    substitute: filterSubstitute(item.substitute)
  }))
}

export const formatRecipePackaging = (recipePackaging: any) => {
  return recipePackaging.map((recipe: any) => ({
    productId: recipe.productId.toString(),
    warehouseTypeIds: recipe.warehouseTypeIds.map(({ warehouse }: any) => warehouse.warehouseTypeId),
    packagingDetail: formatPackagingDetail(recipe.packagingDetail)
  }))
}
