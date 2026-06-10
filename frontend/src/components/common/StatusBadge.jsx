const statusClasses = {
  'Pending': 'bg-warning text-dark',
  'Assigned': 'bg-info text-dark',
  'In Progress': 'bg-primary',
  'Completed': 'bg-success',
};

const StatusBadge = ({ status }) => (
  <span className={`badge ${statusClasses[status] || 'bg-secondary'}`}>{status}</span>
);

export default StatusBadge;
