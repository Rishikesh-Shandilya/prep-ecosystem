import type{
  PageHeaderProps
}
from "./types";


export default function PageHeader({

  title,

  description,

  actions

}: PageHeaderProps) {

  return (

    <div
      className="
        flex
        flex-col
        gap-4

        lg:flex-row
        lg:items-center
        lg:justify-between
      "
    >

      <div>

        <h1
          className="
            text-3xl
            font-bold
          "
        >

          {title}

        </h1>

        {

          description && (

            <p
              className="
                mt-2
                text-slate-400
              "
            >

              {description}

            </p>

          )

        }

      </div>

      {actions}

    </div>

  );

}