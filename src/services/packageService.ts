import api from './api'
import type { DataPackage } from '@/types'

export const packageService = {
  getAll: () => api.get<DataPackage[]>('/packages').then(r => r.data),
}
