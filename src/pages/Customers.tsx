import { useState, useEffect } from "react";
import { Box, Button, Typography, CircularProgress } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { customerService } from "@/services/customerService";
import type { Customer } from "@/types";
import CustomerTable from "@/components/customers/CustomerTable";
import CustomerFormDialog from "@/components/customers/CustomerFormDialog";
import ConfirmDialog from "@/components/common/ConfirmDialog";

const emptyForm = { name: "", email: "", phone: "" };

export default function Customers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [form, setForm] = useState(emptyForm);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      setCustomers(await customerService.getAll());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    customerService.getAll().then((data) => {
      if (!ignore) {
        setCustomers(data);
        setLoading(false);
      }
    });
    return () => {
      ignore = true;
    };
  }, []);

  const handleOpen = (customer?: Customer) => {
    if (customer) {
      setEditingId(customer.id);
      setForm({
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
      });
    } else {
      setEditingId(null);
      setForm(emptyForm);
    }
    setDialogOpen(true);
  };

  const handleSave = async () => {
    if (editingId) {
      await customerService.update(editingId, form);
    } else {
      await customerService.create(form);
    }
    setDialogOpen(false);
    fetchCustomers();
  };

  const handleDelete = async () => {
    if (deleteId) {
      await customerService.remove(deleteId);
      setDeleteDialogOpen(false);
      setDeleteId(null);
      fetchCustomers();
    }
  };

  if (loading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h5">Customers</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpen()}
        >
          Add Customer
        </Button>
      </Box>

      <CustomerTable
        customers={customers}
        onEdit={handleOpen}
        onDelete={(id) => {
          setDeleteId(id);
          setDeleteDialogOpen(true);
        }}
      />

      <CustomerFormDialog
        open={dialogOpen}
        editingId={editingId}
        form={form}
        onChange={setForm}
        onClose={() => setDialogOpen(false)}
        onSave={handleSave}
      />

      <ConfirmDialog
        open={deleteDialogOpen}
        title="Delete Customer?"
        message="Are you sure you want to delete this customer?"
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
      />
    </Box>
  );
}
