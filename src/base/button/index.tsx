import type React from "react";
import type { JSX } from "react/jsx-runtime";
import { clx } from "../../utilities/clx";

type ButtonProps = {
  variant?: "contained" | "outlined" | "text";
  color?: "primary" | "secondary";
  size?: "small" | "medium" | "large";
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

// hashtables of functionsy
// factory

const buttonBaseStyles = "rounded-3xl";

const variants = {
  contained: {
    primary: "bg-primary-500 text-white",
    secondary: "bg-secondary-500 text-white",
  },
  outlined: {
    primary: "text-primary-500 border border-primary-500",
    secondary: "text-secondary-500 border border-secondary-500",
  },
  text: {
    primary: "text-gray-900",
    secondary: "text-gray-900",
  },
};

const sizes = {
  small: "px-2 py-1 text-sm",
  medium: "px-4 py-2 text-base",
  large: "px-6 py-3 text-lg",
};

export const Button: React.FC<ButtonProps> = ({
  variant = "contained",
  children,
  color = "secondary",
  size = "medium",
  ...props
}): JSX.Element => {
  return (
    <button
      className={clx(buttonBaseStyles, variants[variant][color], sizes[size])}
      {...props}
    >
      {children}
    </button>
  );
};


// component composition

// write a component :
// reusable
// configureable
// accessible
// themeable
// responsive
// maintainable
// scalable