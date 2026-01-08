export interface IPropsListARCharacters {
  limit: number | null
  orderBy?: string | null
  pageIndex: number | null
  search?: string | null
  sortBy?: string | null
}

export type IListARCharacters = {
  characterId: string | null
  name: string | null
  asset: string | null
  eventId: string | null
  rewardType: string | null
  rewardTypeValue: string | null
  status: string | null
  arCharacterId: string | null
  characterName: string | null
}

export type IFormInput = {
  name: string | null
  characterId: string | null
  rewardType: string | null
  rewardTypeValue: number | null | string | undefined
  rewardTypeValues?: number | null | string | undefined
  eventId: string | null
  coinId: string | null
  killCount: number | null | undefined
  status: string | null
  voucherId: string | null
}

export type IApiResponse = {
  data: Array<IListARCharacters>
  meta: {
    totalRowCount: number
  }
  total: number
}

export interface IPropsDetailARCharactersID {
  characterId: string
}

export interface IPropsDetailARCharacters {
  arId: string
  status: string
}

export interface IPropsDetailARCharacter {
  arId: string
}
