import api from './api'
import type { Transaction } from '@/types'

export const transactionService = {
  getAll: () => api.get<Transaction[]>('/transactions').then(r => r.data),
  create: (data: Omit<Transaction, 'id'>) => api.post<Transaction>('/transactions', data).then(r => r.data),
  remove: (id: number) => api.delete(`/transactions/${id}`),
}
