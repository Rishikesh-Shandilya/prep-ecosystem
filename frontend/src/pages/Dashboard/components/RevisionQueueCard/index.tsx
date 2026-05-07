import Card
from "../../../../components/ui/Card";

import Button
from "../../../../components/ui/Button";


export default function RevisionQueueCard() {

  return (

    <Card>

      <div
        className="
          flex
          items-start
          justify-between
        "
      >

        <div>

          <h3
            className="
              text-xl
              font-semibold
            "
          >

            Revision Queue

          </h3>

          <p
            className="
              mt-2
              text-slate-400
            "
          >

            You have 18 topics
            pending revision.

          </p>

        </div>

        <Button>

          Start Revising

        </Button>

      </div>

    </Card>

  );

}
