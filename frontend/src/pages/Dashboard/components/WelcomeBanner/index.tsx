import Card
from "../../../../components/ui/Card";


export default function WelcomeBanner() {

  return (

    <Card
      className="
        overflow-hidden
      "
    >

      <div
        className="
          flex
          flex-col
          gap-6

          lg:flex-row
          lg:items-center
          lg:justify-between
        "
      >

        <div>

          <h2
            className="
              text-3xl
              font-bold
              leading-tight
            "
          >

            Continue Your
            <br />
            Preparation Journey

          </h2>

          <p
            className="
              mt-3
              max-w-xl
              text-slate-400
            "
          >

            Stay consistent,
            revise smartly,
            and achieve your
            target exam goals.

          </p>

        </div>

        <div
          className="
            rounded-2xl

            border
            border-border

            bg-background/40

            px-6
            py-5
          "
        >

          <p
            className="
              text-sm
              text-slate-400
            "
          >

            Daily Goal

          </p>

          <h3
            className="
              mt-2
              text-4xl
              font-bold
            "
          >

            4 hrs

          </h3>

        </div>

      </div>

    </Card>

  );

}