// Pill-shaped status label used in tables. Never wraps, readable label, colour per status.
const TONES = {
  green: { color: '#15803D', background: '#F0FDF4', borderColor: '#BBF7D0' },
  blue: { color: '#1D4ED8', background: '#EFF6FF', borderColor: '#BFDBFE' },
  amber: { color: '#B45309', background: '#FFFBEB', borderColor: '#FDE68A' },
  red: { color: '#B91C1C', background: '#FEF2F2', borderColor: '#FECACA' },
  violet: { color: '#6D28D9', background: '#F5F3FF', borderColor: '#DDD6FE' },
  gray: { color: '#475569', background: '#F8FAFC', borderColor: '#E2E8F0' },
};

const STATUS_TONE = {
  completed: 'green', complete: 'green', resolved: 'green', success: 'green', paid: 'green',
  approved: 'green', delivered: 'green', 'delivery-confirmed': 'green', active: 'green',
  accepted: 'blue', confirmed: 'blue', 'in-progress': 'amber', 'start-trip': 'blue',
  pending: 'amber', rescheduled: 'violet', 'pick-up': 'blue',
  cancel: 'red', canceled: 'red', cancelled: 'red', declined: 'red', rejected: 'red',
  failed: 'red', error: 'red', claimed: 'red', refunded: 'violet', blocked: 'red', warning: 'amber',
};

const toLabel = (status) => {
  const s = String(status || '').replace(/[-_]+/g, ' ').trim();
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : 'Unknown';
};

const StatusBadge = ({ status }) => {
  const key = String(status || '').toLowerCase();
  const tone = TONES[STATUS_TONE[key]] || TONES.gray;
  return (
    <span className='status-badge' style={tone} title={toLabel(status)}>
      {toLabel(status)}
    </span>
  );
};

export default StatusBadge;
