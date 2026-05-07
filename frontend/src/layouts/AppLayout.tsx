import Sidebar from "../components/shared/Sidebar";
import Navbar from "../components/shared/Navbar";


interface Props {

  children: React.ReactNode;

}


export default function AppLayout({

  children

}: Props) {

  return (

    <div
      className="
        min-h-screen
        bg-background
        text-foreground
      "
    >

      <Sidebar />

      <div
        className="
          lg:pl-72
        "
      >

        <Navbar />

        <main
          className="
            px-4
            py-6
            lg:px-8
          "
        >

          {children}

        </main>

      </div>

    </div>

  );

}