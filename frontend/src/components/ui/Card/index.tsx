import clsx from "clsx";

import type{
  CardProps
}
from "./types";


export default function Card({

  children,

  className,

  ...props

}: CardProps) {

  return (

    <div

      className={clsx(

        `
          rounded-2xl

          border
          border-border

          bg-muted/40

          p-6

          shadow-card

          backdrop-blur-xl
        `,

        className

      )}

      {...props}

    >

      {children}

    </div>

  );

}