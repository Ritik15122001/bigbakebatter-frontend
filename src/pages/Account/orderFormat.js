export function statusTone(status) {
  if (status === 'Delivered') return 'success';
  if (status === 'Cancelled') return 'err';
  if (status === 'Out for delivery') return 'gold';
  return 'warn';
}

export function fmtDateTime(value) {
  return new Date(value).toLocaleString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true,
  });
}
