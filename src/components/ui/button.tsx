import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button">;

export function Button({ className, type = "button", ...props }: ButtonProps) {
  const classes = ["button", className].filter(Boolean).join(" ");

  return <button className={classes} type={type} {...props} />;
}
