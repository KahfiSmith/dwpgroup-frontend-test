import api from './api'
import type { Customer } from '@/types'

export const customerService = {
  getAll: () => api.get<Customer[]>('/customers').then(r => r.data),
  create: (data: Omit<Customer, 'id'>) => api.post<Customer>('/customers', data).then(r => r.data),
  update: (id: number, data: Omit<Customer, 'id'>) => api.put<Customer>(`/customers/${id}`, data).then(r => r.data),
  remove: (id: number) => api.delete(`/customers/${id}`),
}
