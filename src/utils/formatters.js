export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
    return '₹0';
  }
  const num = Number(amount);
  if (num >= 10000000) {
    const cr = num / 10000000;
    return `₹${cr.toFixed(cr % 1 === 0 ? 1 : 2)} Cr`;
  }
  if (num >= 100000) {
    const lac = num / 100000;
    return `₹${lac.toFixed(lac % 1 === 0 ? 1 : 2)} L`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
};

export const formatFullCurrency = (amount) => {
  if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
    return '₹0';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(amount));
};

export const formatArea = (sqFt) => {
  if (!sqFt && sqFt !== 0) return '—';
  return `${Number(sqFt).toLocaleString('en-IN')} sq.ft`;
};

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const buildWhatsAppLink = (phone = '919820411290', message = '') => {
  const cleanPhone = String(phone).replace(/[^0-9]/g, '');
  const text = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${text}`;
};

export const slugify = (str = '') =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
