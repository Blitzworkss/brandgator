import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline" | "dark-outline" | "whatsapp";

interface BaseProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    external?: boolean;
  };

type ActionButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export type ButtonProps = LinkButtonProps | ActionButtonProps;

export function Button(props: ButtonProps) {
  if ("href" in props && props.href) {
    const {
      href,
      external,
      variant = "primary",
      className,
      children,
      ...rest
    } = props;
    const variantClass = `btn-${variant}`;

    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={cn("btn", variantClass, className)}
          {...rest}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={cn("btn", variantClass, className)} {...rest}>
        {children}
      </Link>
    );
  }

  const {
    variant = "primary",
    className,
    children,
    type = "button",
    ...rest
  } = props as ActionButtonProps;
  const variantClass = `btn-${variant}`;

  return (
    <button
      type={type}
      className={cn("btn", variantClass, className)}
      {...rest}
    >
      {children}
    </button>
  );
}
