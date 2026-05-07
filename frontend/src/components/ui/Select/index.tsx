import type{
  SelectProps
}
from "./types";


export default function Select({

  label,

  options,

  value,

  onChange

}: SelectProps) {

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

      <select

        value={value}

        onChange={(e) =>
          onChange(
            e.target.value
          )
        }

        className="
          h-12

          rounded-xl

          border
          border-border

          bg-muted/40

          px-4

          text-sm
        "

      >

        {

          options.map((option) => (

            <option

              key={option.value}

              value={option.value}

            >

              {option.label}

            </option>

          ))

        }

      </select>

    </div>

  );

}