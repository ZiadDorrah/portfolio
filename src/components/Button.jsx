export const Button = ({
  className = "",
  size = "default",
  children,
  ...props
}) => {
  const baseClasses =
    "relative overflow-hidden rounded-full font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-primary bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/25";

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    default: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };
  // With an href the button renders as a link, so the whole button is clickable.
  const Tag = props.href ? "a" : "button";
  const classes = `${baseClasses} ${sizeClasses[size]} ${Tag === "a" ? "inline-block" : ""} ${className}`;
  return (
    <Tag className={classes} {...props}>
      <span className="relative flex items-center justify-center gap-2">
        {children}
      </span>
    </Tag>
  );
};
