import type { ButtonHTMLAttributes, Ref } from 'react';
import clsx from 'clsx';
import './SquareButton.css';

type SquareButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  'aria-label': string;
  ref?: Ref<HTMLButtonElement>;
};

export default function SquareButton({ className, ...props }: SquareButtonProps) {
  return <button type="button" className={clsx('square-button', className)} {...props} />;
}
