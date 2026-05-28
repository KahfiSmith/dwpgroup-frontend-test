import { useState, useEffect } from 'react'
import { Box, Button, Typography, CircularProgress, Snackbar, Alert } from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import { transactionService } from '@/services/transactionService'
import { customerService } from '@/services/customerService'
import { packageService } from '@/services/packageService'
import type { Transaction, Customer, DataPackage } from '@/types'
import TransactionTable from '@/components/transactions/TransactionTable'
import PurchaseDialog from '@/components/transactions/PurchaseDialog'

export default function Transactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [packages, setPackages] = useState<DataPackage[]>([])
  const [loading, setLoading] = useState(true)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({ open: false, message: '', severity: 'success' })

  const fetchData = async () => {
    setLoading(true)
    try {
      const [txData, custData, pkgData] = await Promise.all([
        transactionService.getAll(),
        customerService.getAll(),
        packageService.getAll(),
      ])
      setTransactions(txData)
      setCustomers(custData)
      setPackages(pkgData)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let ignore = false
    Promise.all([
      transactionService.getAll(),
      customerService.getAll(),
      packageService.getAll(),
    ]).then(([txData, custData, pkgData]) => {
      if (!ignore) {
        setTransactions(txData)
        setCustomers(custData)
        setPackages(pkgData)
        setLoading(false)
      }
    })
    return () => { ignore = true }
  }, [])

  const handlePurchase = async (customerId: number, packageId: number) => {
    const customer = customers.find(c => c.id === customerId)
    const pkg = packages.find(p => p.id === packageId)
    if (!customer || !pkg) return

    try {
      await transactionService.create({
        customerId: customer.id,
        customerName: customer.name,
        packageId: pkg.id,
        packageName: pkg.name,
        price: pkg.price,
        date: new Date().toISOString(),
        status: 'success',
      })
      setSnackbar({ open: true, message: `Berhasil membeli ${pkg.name} untuk ${customer.name}`, severity: 'success' })
      fetchData()
    } catch {
      setSnackbar({ open: true, message: 'Gagal membuat transaksi', severity: 'error' })
    }
  }

  const handleDelete = async (id: number) => {
    try {
      await transactionService.remove(id)
      setSnackbar({ open: true, message: 'Transaksi berhasil dihapus', severity: 'success' })
      fetchData()
    } catch {
      setSnackbar({ open: true, message: 'Gagal menghapus transaksi', severity: 'error' })
    }
  }

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h5">Transaksi</Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={() => setDialogOpen(true)}>Beli Paket</Button>
      </Box>

      <TransactionTable transactions={transactions} onDelete={handleDelete} />

      <PurchaseDialog
        open={dialogOpen}
        customers={customers}
        packages={packages}
        onClose={() => setDialogOpen(false)}
        onSubmit={handlePurchase}
      />

      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={() => setSnackbar(s => ({ ...s, open: false }))} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}>
        <Alert severity={snackbar.severity} variant="filled">{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  )
}
