import clsx from "clsx";

import {
  Loader2
}
from "lucide-react";

import type {
  ButtonProps
}
from "./types";


const variantClasses = {

  primary: `
    bg-primary
    text-white

    hover:opacity-90
  `,

  secondary: `
    bg-secondary
    text-white

    hover:opacity-90
  `,

  outline: `
    border
    border-border

    bg-transparent

    hover:bg-muted
  `,

  ghost: `
    bg-transparent

    hover:bg-muted
  `,

  danger: `
    bg-danger
    text-white

    hover:opacity-90
  `

};


const sizeClasses = {

  sm: `
    h-9
    px-4
    text-sm
  `,

  md: `
    h-11
    px-5
    text-sm
  `,

  lg: `
    h-12
    px-6
    text-base
  `

};


export default function Button({

  children,

  className,

  variant = "primary",

  size = "md",

  isLoading = false,

  disabled,

  ...props

}: ButtonProps) {

  return (

    <button

      className={clsx(

        `
          inline-flex
          items-center
          justify-center
          gap-2

          rounded-xl

          font-medium

          transition-all
          duration-200

          disabled:cursor-not-allowed
          disabled:opacity-50
        `,

        variantClasses[variant],

        sizeClasses[size],

        className

      )}

      disabled={
        disabled || isLoading
      }

      {...props}

    >

      {

        isLoading && (

          <Loader2
            size={18}
            className="animate-spin"
          />

        )

      }

      {children}

    </button>

  );

}