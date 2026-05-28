import api from './api'
import type { User } from '@/types'

export const authService = {
  login: async (email: string, password: string): Promise<User | null> => {
    const { data } = await api.get<User[]>('/users', { params: { email, password } })
    return data.length > 0 ? data[0] : null
  },
}
