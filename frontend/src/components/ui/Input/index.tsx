import clsx from "clsx";

import type{
  InputProps
}
from "./types";


export default function Input({

  label,

  error,

  className,

  ...props

}: InputProps) {

  return (

    <div
      className="
        flex
        flex-col
        gap-2
      "
    >

      {

        label && (

          <label
            className="
              text-sm
              font-medium
            "
          >

            {label}

          </label>

        )

      }

      <input

        className={clsx(

          `
            h-12
            w-full

            rounded-xl

            border
            border-border

            bg-muted/40

            px-4

            text-sm

            transition-all

            placeholder:text-slate-500

            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
          `,

          error &&
          `
            border-danger
          `,

          className

        )}

        {...props}

      />

      {

        error && (

          <p
            className="
              text-sm
              text-danger
            "
          >

            {error}

          </p>

        )

      }

    </div>

  );

}