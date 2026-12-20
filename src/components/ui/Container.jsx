export function Container({ as: Component = "div", className = "", children, ...props }) {
  return (
    <Component className={`mx-auto w-full max-w-[var(--container-max-width)] px-4 sm:px-6 lg:px-8 ${className}`} {...props}>
      {children}
    </Component>
  );
}
