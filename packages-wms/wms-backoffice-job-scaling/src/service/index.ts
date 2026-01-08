import * as utils from '@backoffice/utils'
import { IPropsListJobScaling, IPropsPickProductJobScaling, IPropsStartOrEndJobScaling } from '../types'

export const jobScalingOnRequestGetList = async (params: IPropsListJobScaling) => {
  return await utils.HttpClient.get('/api/supply-chain/v1/backoffice/inventory/job-scaling', {
    params: {
      limit: params.limit,
      pageIndex: params.pageIndex,
      ...(params.expectedQty ? { expectedQty: params.expectedQty } : {}),
      ...(params.resultQty ? { resultQty: params.resultQty } : {}),
      ...(params.finishDate ? { finishDate: params.finishDate } : {}),
      ...(params.isPickList ? { isPickList: params.isPickList } : {}),
      ...(params.jobOrderCode ? { jobOrderCode: params.jobOrderCode } : {}),
      ...(params.jobOrderDate ? { jobOrderDate: params.jobOrderDate } : {}),
      ...(params.productCode ? { productCode: params.productCode } : {}),
      ...(params.productName ? { productName: params.productName } : {}),
      ...(params.status ? { status: params.status } : {}),
      ...(params.unitOfMeasure ? { unitOfMeasure: params.unitOfMeasure } : {}),
      ...(params.orderBy ? { orderBy: params.orderBy } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {})
    }
  })
}

export const jobScalingOnRequestGetDetail = async (id: string) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/job-scaling/${id}`)

  // return await utils.HttpClient.post('https://jsonplaceholder.typicode.com/posts', {
  //   data: {
  //     jobScalingId: 'feb0f254-1052-4b0c-87f4-04f70a88be8f',
  //     jobOrderId: '34ec3209-7fb0-4f7e-8d82-8c086f90b791',
  //     jobOrderCode: 'JO00185',
  //     recipeId: '8bbc0bbf-6761-4bb6-9ce7-f120550146b8',
  //     recipePackagingId: '7686f49a-91b9-47f1-ad1e-b4b8cb8e1e25',
  //     productId: 914,
  //     productCode: 'WIP0002',
  //     productName: 'WIP TELUR BARENDO GORENG ( Mix in outlet )',
  //     masterWarehouseId: 2,
  //     masterWarehouseName: 'Central Kitchen Taman Tekno BSD',
  //     jobOrderDate: '2023-11-26 00:00:00',
  //     finishDate: null,
  //     additionalInfo: '-',
  //     baseUOM: 'GR',
  //     baseExpectedQty: 300.0,
  //     conversionValue: 300.0,
  //     uOMConversion: 'BATCH',
  //     expectedQty: 1.0,
  //     resultQty: null,
  //     yield: 300.0,
  //     status: 'READY_TO_COOK',
  //     totalPrice: 0.0,
  //     dedicatedWarehouseTypeId: 1,
  //     dedicatedWarehouseName: 'Main Stock Locations',
  //     isStart: false,
  //     jobOrderMasterProductList: [
  //       {
  //         jobOrderMasterProductId: '8efd9441-3e6a-41b6-8c1c-e638e91a2cd6',
  //         masterProductId: 463,
  //         productName: 'WIP BARENDO MIX ONLY',
  //         productCode: 'RF0146',
  //         reqQty: 300,
  //         pickedQty: 300.0,
  //         outstandingQty: 0.0,
  //         uOM: 'GR',
  //         unitPrice: 160.0058
  //       },
  //       {
  //         jobOrderMasterProductId: '9242f457-d2e0-4eea-8832-04ce391cd47e',
  //         masterProductId: 212,
  //         productName: 'Egg Chicken Natural',
  //         productCode: 'RF0062',
  //         reqQty: 8,
  //         pickedQty: 8.0,
  //         outstandingQty: 0.0,
  //         uOM: 'PIECE',
  //         unitPrice: 907.783
  //       },
  //       {
  //         jobOrderMasterProductId: '3b66bd66-eb90-4f03-a8b7-8c0560aa22fb',
  //         masterProductId: 295,
  //         productName: 'Oil Cooking / Minyak Goreng',
  //         productCode: 'RF0009',
  //         reqQty: 400,
  //         pickedQty: 400.32,
  //         outstandingQty: -0.32,
  //         uOM: 'ML',
  //         unitPrice: 5.01547
  //       }
  //     ],
  //     jobOrderExtraMasterProductList: [
  //       {
  //         jobScalingInventoryId: '977072a7-9efe-40fa-97c2-33ba0c2a8574',
  //         masterProductId: 295,
  //         productName: 'Oil Cooking / Minyak Goreng',
  //         productCode: 'RF0009',
  //         expiredDate: '2023-12-31 00:00:00',
  //         extraQty: 200.16,
  //         uOM: 'ML'
  //       },
  //       {
  //         jobScalingInventoryId: 'ec673bf1-dc55-438f-b144-70642c2c845d',
  //         masterProductId: 295,
  //         productName: 'Oil Cooking / Minyak Goreng',
  //         productCode: 'RF0009',
  //         expiredDate: '2023-12-31 00:00:00',
  //         extraQty: 200.16,
  //         uOM: 'ML'
  //       }
  //     ]
  //   }
  // })
}

export const jobScalingOnRequestStartOrEnd = async (id: string, params: IPropsStartOrEndJobScaling) => {
  return await utils.HttpClient.post(`/api/supply-chain/v1/backoffice/inventory/job-scaling/${id}`, undefined, {
    params
  })
}

export const jobScalingOnRequestRecommendedProduct = async (id: string, isExtra: boolean) => {
  return await utils.HttpClient.get(`/api/supply-chain/v1/backoffice/inventory/job-scaling/recommended-product/${id}`, {
    params: {
      isExtra: isExtra.toString()
    }
  })
}

export const jobScalingOnRequestProductPickUp = async (params: IPropsPickProductJobScaling) => {
  return await utils.HttpClient.post(
    `/api/supply-chain/v1/backoffice/inventory/job-scaling/pick-product-inventory`,
    params
  )
}
