import type React from "react";
import type { JSX } from "react/jsx-runtime";
import { clx } from "../../../utilities/clx";

type ButtonProps = {
  variant?: "contained" | "outlined" | "text";
  color?: "primary" | "secondary" | "info";
  size?: "small" | "medium" | "large";
  icon?: JSX.Element;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

// hashtables of functionsy

// factory

const buttonBaseStyles =
  "rounded-full outline-none flex items-center justify-center";

const variants = {
  contained: {
    primary: "bg-primary-500 text-white",
    secondary: "bg-secondary-500 text-white",
    info: "border border-1 border-gray-200 shadow-md bg-gray-50",
    sizes: {
      small: "px-5 py-2 text-sm",
      medium: "px-6 py-2 text-base",
      large: "px-7 py-3 text-lg",
    },
  },

  outlined: {
    primary: "text-primary-500 border border-primary-500",
    secondary: "text-secondary-500 border border-secondary-500",
    info: "border border-1 border-gray-200 shadow-md bg-gray-50",

    sizes: {
      small: "px-4 py-1 text-sm",
      medium: "px-6 py-2 text-base",
      large: "px-8 py-3 text-lg",
    },
  },
  text: {
    primary: "text-gray-900",
    secondary: "text-gray-900",
    info: "border border-1 border-gray-200 shadow-md bg-gray-50",

    sizes: {
      small: "p-1 text-sm",
      medium: "p-2 text-base",
      large: "p-3 text-lg",
    },
  },
};

export const Button: React.FC<ButtonProps> = ({
  variant = "contained",
  children,
  color = "secondary",
  size = "medium",
  icon,
  ...props
}): JSX.Element => {
  return (
    <button
      className={clx(
        buttonBaseStyles,
        variants[variant][color],
        variants[variant]["sizes"][size],
      )}
      {...props}
    >
      {children}
      {/* conditional rendering */}
      {icon && <span>{icon}</span>}
    </button>
  );
};

// component composition example
// write a component :
// reusable
// configureable
// accessible
// themeable
// responsive
// maintainable
// scalable
