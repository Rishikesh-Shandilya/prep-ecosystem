import clsx from "clsx";

import type{
  TextareaProps
}
from "./types";


export default function Textarea({

  label,

  error,

  className,

  ...props

}: TextareaProps) {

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

      <textarea

        className={clsx(

          `
            min-h-[120px]
            w-full

            rounded-xl

            border
            border-border

            bg-muted/40

            px-4
            py-3

            text-sm

            transition-all

            placeholder:text-slate-500

            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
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