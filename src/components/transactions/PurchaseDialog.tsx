import { useState } from 'react'
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  FormControl, InputLabel, Select, MenuItem, Button,
  Stepper, Step, StepLabel, Box, Typography, Card, CardContent, Chip,
} from '@mui/material'
import type { Customer, DataPackage } from '@/types'
import { formatCurrency } from '@/utils/formatCurrency'

interface Props {
  open: boolean
  customers: Customer[]
  packages: DataPackage[]
  onClose: () => void
  onSubmit: (customerId: number, packageId: number) => void
}

const steps = ['Pilih Customer', 'Pilih Paket', 'Konfirmasi']

export default function PurchaseDialog({ open, customers, packages, onClose, onSubmit }: Props) {
  const [activeStep, setActiveStep] = useState(0)
  const [selectedCustomer, setSelectedCustomer] = useState<number | ''>('')
  const [selectedPackage, setSelectedPackage] = useState<number | ''>('')

  const customer = customers.find(c => c.id === selectedCustomer)
  const pkg = packages.find(p => p.id === selectedPackage)

  const handleClose = () => {
    setActiveStep(0)
    setSelectedCustomer('')
    setSelectedPackage('')
    onClose()
  }

  const handleSubmit = () => {
    if (selectedCustomer && selectedPackage) {
      onSubmit(selectedCustomer as number, selectedPackage as number)
      handleClose()
    }
  }

  const canNext = () => {
    if (activeStep === 0) return !!selectedCustomer
    if (activeStep === 1) return !!selectedPackage
    return true
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Pembelian Paket Data</DialogTitle>
      <DialogContent>
        <Stepper activeStep={activeStep} sx={{ my: 2 }}>
          {steps.map(label => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
        </Stepper>

        {activeStep === 0 && (
          <FormControl fullWidth margin="normal">
            <InputLabel>Customer</InputLabel>
            <Select value={selectedCustomer} label="Customer" onChange={e => setSelectedCustomer(e.target.value as number)}>
              {customers.map(c => (
                <MenuItem key={c.id} value={c.id}>{c.name} — {c.phone}</MenuItem>
              ))}
            </Select>
          </FormControl>
        )}

        {activeStep === 1 && (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mt: 1 }}>
            {packages.map(p => (
              <Card
                key={p.id}
                variant="outlined"
                sx={{ cursor: 'pointer', border: selectedPackage === p.id ? 2 : 1, borderColor: selectedPackage === p.id ? 'primary.main' : 'divider' }}
                onClick={() => setSelectedPackage(p.id)}
              >
                <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', py: 1.5, '&:last-child': { pb: 1.5 } }}>
                  <Box>
                    <Typography variant="subtitle1" fontWeight="bold">{p.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{p.quota} • {p.duration}</Typography>
                  </Box>
                  <Chip label={formatCurrency(p.price)} color={selectedPackage === p.id ? 'primary' : 'default'} />
                </CardContent>
              </Card>
            ))}
          </Box>
        )}

        {activeStep === 2 && customer && pkg && (
          <Card variant="outlined" sx={{ mt: 2 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>Ringkasan Pembelian</Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">Customer</Typography>
                  <Typography fontWeight="bold">{customer.name}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">Phone</Typography>
                  <Typography>{customer.phone}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">Paket</Typography>
                  <Typography fontWeight="bold">{pkg.name}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography color="text.secondary">Kuota</Typography>
                  <Typography>{pkg.quota} / {pkg.duration}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1, pt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="h6">Total</Typography>
                  <Typography variant="h6" color="primary">{formatCurrency(pkg.price)}</Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        )}
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2 }}>
        <Button onClick={handleClose}>Batal</Button>
        {activeStep > 0 && <Button onClick={() => setActiveStep(s => s - 1)}>Kembali</Button>}
        {activeStep < 2 ? (
          <Button variant="contained" disabled={!canNext()} onClick={() => setActiveStep(s => s + 1)}>Lanjut</Button>
        ) : (
          <Button variant="contained" color="success" onClick={handleSubmit}>Konfirmasi Pembelian</Button>
        )}
      </DialogActions>
    </Dialog>
  )
}
