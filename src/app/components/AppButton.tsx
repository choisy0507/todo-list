type AppButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'default' | 'primary' | 'danger' | 'success';
  type?: 'button' | 'submit';
};

export default function AppButton({
  children,
  onClick,
  variant = 'default',
  type = 'button',
}: AppButtonProps) {
  const variantClass = {
    default: 'bg-[var(--slate-300)] text-[var(--slate-900)]',
    primary: 'bg-[var(--violet-600)] text-white',
    danger: 'bg-[var(--rose-500)] text-white',
    success: 'bg-[var(--lime-300)] text-[var(--slate-900)]',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`todo-shadow h-[56px] min-w-[140px] rounded-full border-2 border-[var(--slate-900)] px-6 text-base font-bold whitespace-nowrap md:h-[64px] md:min-w-[168px] md:text-xl ${variantClass[variant]}`}
    >
      {children}
    </button>
  );
}
