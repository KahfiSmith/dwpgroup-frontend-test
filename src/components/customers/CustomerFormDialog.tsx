import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from '@mui/material'

interface FormData {
  name: string
  email: string
  phone: string
}

interface Props {
  open: boolean
  editingId: number | null
  form: FormData
  onChange: (form: FormData) => void
  onClose: () => void
  onSave: () => void
}

export default function CustomerFormDialog({ open, editingId, form, onChange, onClose, onSave }: Props) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{editingId ? 'Edit Customer' : 'Add Customer'}</DialogTitle>
      <DialogContent>
        <TextField fullWidth label="Name" value={form.name} onChange={e => onChange({ ...form, name: e.target.value })} margin="normal" required />
        <TextField fullWidth label="Email" type="email" value={form.email} onChange={e => onChange({ ...form, email: e.target.value })} margin="normal" required />
        <TextField fullWidth label="Phone" value={form.phone} onChange={e => onChange({ ...form, phone: e.target.value })} margin="normal" required />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={onSave} disabled={!form.name || !form.email}>Save</Button>
      </DialogActions>
    </Dialog>
  )
}
