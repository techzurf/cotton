import { ButtonHTMLAttributes } from 'react';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary';
};

export default function Button({ variant = 'primary', className = '', ...props }: Props) {
  const base = 'rounded-lg px-4 py-2 text-sm font-semibold transition';
  const styles =
    variant === 'primary'
      ? 'bg-navy-700 text-white hover:bg-navy-800'
      : 'border border-navy-700 text-navy-700 hover:bg-navy-50';

  return <button className={`${base} ${styles} ${className}`} {...props} />;
}
