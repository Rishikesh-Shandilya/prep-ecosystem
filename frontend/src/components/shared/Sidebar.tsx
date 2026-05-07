import {
  LayoutDashboard,
  CalendarDays,
  Brain,
  BarChart3,
  BookOpen
}
from "lucide-react";


const navItems = [

  {

    label: "Dashboard",

    icon: LayoutDashboard

  },

  {

    label: "Planner",

    icon: CalendarDays

  },

  {

    label: "Revisions",

    icon: Brain

  },

  {

    label: "Analytics",

    icon: BarChart3

  },

  {

    label: "Subjects",

    icon: BookOpen

  }

];


export default function Sidebar() {

  return (

    <aside

      className="
        hidden
        lg:flex

        fixed
        left-0
        top-0

        h-screen
        w-72

        flex-col

        border-r
        border-border

        bg-muted/30

        backdrop-blur-xl
      "

    >

      <div
        className="
          px-6
          py-8
        "
      >

        <h1
          className="
            text-2xl
            font-bold
          "
        >

          Prep Ecosystem

        </h1>

      </div>

      <nav
        className="
          flex
          flex-col
          gap-2

          px-4
        "
      >

        {

          navItems.map((item) => {

            const Icon =
              item.icon;

            return (

              <button

                key={item.label}

                className="
                  flex
                  items-center
                  gap-3

                  rounded-xl

                  px-4
                  py-3

                  text-sm
                  font-medium

                  transition-all

                  hover:bg-primary
                  hover:text-white
                "

              >

                <Icon size={20} />

                {item.label}

              </button>

            );

          })

        }

      </nav>

    </aside>

  );

}