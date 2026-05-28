export interface User {
  id: number
  email: string
  password: string
  name: string
}

export interface Customer {
  id: number
  name: string
  email: string
  phone: string
}

export interface DataPackage {
  id: number
  name: string
  quota: string
  duration: string
  price: number
}

export interface Transaction {
  id: number
  customerId: number
  customerName: string
  packageId: number
  packageName: string
  price: number
  date: string
  status: string
}
