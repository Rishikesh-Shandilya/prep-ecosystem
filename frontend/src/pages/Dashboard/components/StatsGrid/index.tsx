import {

  BookOpen,

  Brain,

  BarChart3,

  Flame

} from "lucide-react";

import Card
from "../../../../components/ui/Card";


const stats = [

  {

    label: "Topics Completed",

    value: "124",

    icon: BookOpen

  },

  {

    label: "Revision Due",

    value: "18",

    icon: Brain

  },

  {

    label: "Study Streak",

    value: "12 Days",

    icon: Flame

  },

  {

    label: "Completion Rate",

    value: "67%",

    icon: BarChart3

  }

];


export default function StatsGrid() {

  return (

    <div
      className="
        grid
        gap-6

        sm:grid-cols-2
        xl:grid-cols-4
      "
    >

      {

        stats.map((stat) => {

          const Icon =
            stat.icon;

          return (

            <Card
              key={stat.label}
            >

              <div
                className="
                  flex
                  items-start
                  justify-between
                "
              >

                <div>

                  <p
                    className="
                      text-sm
                      text-slate-400
                    "
                  >

                    {stat.label}

                  </p>

                  <h3
                    className="
                      mt-3
                      text-3xl
                      font-bold
                    "
                  >

                    {stat.value}

                  </h3>

                </div>

                <div
                  className="
                    rounded-xl

                    bg-primary/10

                    p-3

                    text-primary
                  "
                >

                  <Icon size={22} />

                </div>

              </div>

            </Card>

          );

        })

      }

    </div>

  );

}