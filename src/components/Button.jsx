export default function Button({
  as: Comp = "button",
  children,
  className = "",
  ...props
}) {
  return (
    <Comp className={`btn ${className}`} {...props}>
      {children}
    </Comp>
  );
}
