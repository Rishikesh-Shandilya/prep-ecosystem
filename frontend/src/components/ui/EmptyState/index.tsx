import type{
  EmptyStateProps
}
from "./types";


export default function EmptyState({

  title,

  description,

  action

}: EmptyStateProps) {

  return (

    <div
      className="
        flex
        flex-col
        items-center
        justify-center

        rounded-2xl

        border
        border-dashed
        border-border

        bg-muted/20

        px-6
        py-16

        text-center
      "
    >

      <h3
        className="
          text-2xl
          font-semibold
        "
      >

        {title}

      </h3>

      {

        description && (

          <p
            className="
              mt-3
              max-w-md
              text-slate-400
            "
          >

            {description}

          </p>

        )

      }

      {

        action && (

          <div
            className="
              mt-6
            "
          >

            {action}

          </div>

        )

      }

    </div>

  );

}