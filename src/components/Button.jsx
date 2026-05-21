const variants = {
  primary: 'comic-press-primary',
  secondary: 'comic-press-secondary',
  danger: 'comic-press-danger',
};

const sizes = {
  sm: 'btn-sm',
  md: 'btn-md',
  lg: 'btn-lg',
};

export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  block = false,
  grow = false,
  className = '',
  ...props
}) => {
  const classes = [
    variants[variant],
    sizes[size],
    block ? 'btn-block' : '',
    grow ? 'btn-grow' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};
