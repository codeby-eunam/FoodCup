import React from "react";
import clsx from "clsx";

type ButtonVariants = "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
type ButtonSizes = "default" | "sm" | "lg" | "icon";

interface BaseButtonProps {
  variant?: ButtonVariants;
  size?: ButtonSizes;
  className?: string;
}

/**
 * 제네릭으로 as를 받아서 HTMLButtonElement / HTMLAnchorElement에 맞는 props 전달
 */
export function Button<T extends React.ElementType = "button">({
  as,
  variant = "default",
  size = "default",
  className,
  ...props
}: BaseButtonProps & React.ComponentPropsWithoutRef<T> & { as?: T }) {
  const Comp = as || "button";

  const base = "inline-flex items-center justify-center gap-2 rounded text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50";
  const variants: Record<string, string> = {
    default: "bg-blue-500 text-white hover:bg-blue-600",
    destructive: "bg-red-500 text-white hover:bg-red-600",
    outline: "border border-gray-300 text-gray-800 hover:bg-gray-100",
    secondary: "bg-gray-100 text-gray-800 hover:bg-gray-200",
    ghost: "hover:bg-gray-100",
    link: "text-blue-600 underline-offset-4 hover:underline",
  };
  const sizes: Record<string, string> = {
    default: "h-9 px-4 py-2",
    sm: "h-8 px-3 text-sm",
    lg: "h-10 px-6 text-base",
    icon: "h-9 w-9 p-0",
  };

  return <Comp className={clsx(base, variants[variant], sizes[size], className)} {...props} />;
}
