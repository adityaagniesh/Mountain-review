import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MountainContainer } from "@/components/MountainContainer";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-0">
        {/* Green Mountain Container */}
        <div className="border-r border-gray-200 last:border-r-0 lg:pr-4">
          <MountainContainer
            colorScheme="green"
            views={125420}
            likes={8934}
            reviews={1256}
          />
        </div>

        {/* Red Mountain Container */}
        <div className="border-r border-gray-200 last:border-r-0 lg:px-4">
          <MountainContainer
            colorScheme="red"
            views={89750}
            likes={6231}
            reviews={892}
          />
        </div>

        {/* Yellow Mountain Container */}
        <div className="border-r border-gray-200 last:border-r-0 lg:pl-4">
          <MountainContainer
            colorScheme="yellow"
            views={156890}
            likes={12456}
            reviews={2103}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
