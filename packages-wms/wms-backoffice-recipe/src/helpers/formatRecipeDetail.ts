const filterSubstitute = (substitute: any) => {
  const result = []

  for (const item of substitute) {
    if (Object.values(item).every((value: any) => Boolean(value) || !isNaN(value))) {
      result.push({
        masterProductId: item.masterProductId.toString(),
        qtyUnit: item.qtyUnit,
        scrapFactor: item.scrapFactor,
        seq: result.length + 1
      })
    }
  }

  return result
}

export const formatRecipeDetail = (recipeDetail: any) => {
  return recipeDetail.map((recipe: any) => ({
    masterProductId: recipe.masterProductId.toString(),
    qtyUnit: recipe.qtyUnit,
    scrapFactor: recipe.scrapFactor,
    substitute: filterSubstitute(recipe.substitute)
  }))
}
