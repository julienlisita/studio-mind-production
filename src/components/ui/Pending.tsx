import clsx from 'clsx';
import './Pending.css';

/** Les contenus non fournis ne sont visibles qu'en développement. */
export const SHOW_PENDING = process.env.NODE_ENV !== 'production';

export default function Pending({
  label,
  className,
  inline = false,
}: {
  label: string;
  className?: string;
  inline?: boolean;
}) {
  if (!SHOW_PENDING) return null;
  const Tag = inline ? 'span' : 'p';
  return <Tag className={clsx('pending', className)}>[{label}]</Tag>;
}
