import { api } from '../../../conf/Api'
import type { Offer } from '../types'

export async function getAvailableOffers(): Promise<Offer[]> {
  const { data } = await api.get<Offer[]>('/offers')

  return data
}
