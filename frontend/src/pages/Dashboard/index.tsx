import AppLayout
from "../../layouts/AppLayout";

import PageHeader
from "../../components/ui/PageHeader";

import WelcomeBanner
from "./components/WelcomeBanner";

import StatsGrid
from "./components/StatsGrid";

import RevisionQueueCard
from "./components/RevisionQueueCard";


export default function DashboardPage() {

  return (

    <AppLayout>

      <div
        className="
          space-y-8
        "
      >

        <PageHeader

          title="Dashboard"

          description="
            Track progress,
            manage revisions,
            and stay consistent.
          "

        />

        <WelcomeBanner />

        <StatsGrid />

        <div
          className="
            grid
            gap-6

            xl:grid-cols-2
          "
        >

          <RevisionQueueCard />

        </div>

      </div>

    </AppLayout>

  );

}