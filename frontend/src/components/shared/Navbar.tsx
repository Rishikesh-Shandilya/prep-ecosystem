import {
  Bell,
  Search
}
from "lucide-react";


export default function Navbar() {

  return (

    <header

      className="
        sticky
        top-0
        z-40

        flex
        items-center
        justify-between

        border-b
        border-border

        bg-background/70

        px-4
        py-4

        backdrop-blur-xl

        lg:px-8
      "

    >

      <div
        className="
          flex
          items-center
          gap-3
        "
      >

        <div
          className="
            flex
            items-center
            gap-2

            rounded-xl

            border
            border-border

            bg-muted

            px-4
            py-2
          "
        >

          <Search size={18} />

          <input

            placeholder="
              Search topics...
            "

            className="
              bg-transparent
              text-sm
            "

          />

        </div>

      </div>

      <button
        className="
          relative

          rounded-xl

          border
          border-border

          bg-muted

          p-3
        "
      >

        <Bell size={18} />

      </button>

    </header>

  );

}