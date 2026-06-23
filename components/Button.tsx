'use client';

export const Button = ({
  label,
  onClick,
  variant,
  icon,
}: {
  label: string;
  onClick: () => void;
  variant: 'primary' | 'secondary';
  icon?: React.ReactNode;
}) => {
  const baseClasses =
    'flex flex-row items-center px-4 py-2 rounded-md font-semibold transition-colors duration-300 cursor-pointer';
  const variantClasses =
    variant === 'primary'
      ? 'bg-primary text-white hover:bg-primary/80'
      : 'border border-solid border-primary text-primary hover:bg-gray-200';

  return (
    <button className={`${baseClasses} ${variantClasses}`} onClick={onClick}>
      {icon && <span className="mr-2">{icon}</span>}
      {label}
    </button>
  );
};
