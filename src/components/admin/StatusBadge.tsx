import { STATUS_LABEL, type Shown } from '../../lib/admin';

export default function StatusBadge({ status }: { status: Shown }) {
  return <span className={`status status--${status}`}>{STATUS_LABEL[status]}</span>;
}
