const baseStyles = 'inline-flex items-center justify-center rounded-full uppercase tracking-[0.35em] text-[11px] font-medium leading-none transition-all duration-300 focus-visible:outline-offset-4 focus-visible:outline-tarunai-gold focus-visible:ring-2 focus-visible:ring-tarunai-gold';

const variantMap = {
  primary: 'bg-tarunai-gold text-black hover:bg-yellow-300 shadow-[0_10px_30px_rgba(212,175,55,0.35)]',
  outline: 'border border-white/30 text-white hover:border-tarunai-gold hover:text-tarunai-gold bg-black/50'
};

const Button = ({ variant = 'primary', className = '', children, ...props }) => {
  const variantClasses = variantMap[variant] ?? variantMap.primary;
  return (
    <button className={`${baseStyles} ${variantClasses} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
};

export default Button;
