import { useState } from 'react'
import {
  IconButton, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Paper,
  TextField, Box,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import type { Transaction } from '@/types'
import { formatCurrency } from '@/utils/formatCurrency'

interface Props {
  transactions: Transaction[]
  onDelete: (id: number) => void
}

export default function TransactionTable({ transactions, onDelete }: Props) {
  const [search, setSearch] = useState('')

  const filtered = transactions.filter(tx =>
    tx.customerName.toLowerCase().includes(search.toLowerCase()) ||
    tx.packageName.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <Box>
      <Box sx={{ mb: 2 }}>
        <TextField size="small" label="Cari customer/paket" value={search} onChange={e => setSearch(e.target.value)} sx={{ minWidth: 250 }} />
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Tanggal</TableCell>
              <TableCell>Customer</TableCell>
              <TableCell>Paket</TableCell>
              <TableCell>Harga</TableCell>
              <TableCell align="right">Aksi</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow><TableCell colSpan={5} align="center">Tidak ada transaksi</TableCell></TableRow>
            ) : filtered.map((tx) => (
              <TableRow key={tx.id}>
                <TableCell>{new Date(tx.date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</TableCell>
                <TableCell>{tx.customerName}</TableCell>
                <TableCell>{tx.packageName}</TableCell>
                <TableCell>{formatCurrency(tx.price)}</TableCell>
                <TableCell align="right">
                  <IconButton color="error" size="small" onClick={() => onDelete(tx.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  )
}
