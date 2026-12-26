import { capitalize } from './entryTypes';

const styles = {
  new: 'bg-sprout text-forest',
  accepted: 'bg-leaf text-white',
  replied: 'bg-leaf text-white',
  contacted: 'bg-mist text-ink',
  rejected: 'text-ink-soft ring-1 ring-inset ring-ink/20',
  closed: 'text-ink-soft ring-1 ring-inset ring-ink/20',
};

export default function StatusBadge({ status }) {
  return <span className={`inline-block rounded-full px-3 py-1 text-sm font-semibold ${styles[status]}`}>{capitalize(status)}</span>;
}
