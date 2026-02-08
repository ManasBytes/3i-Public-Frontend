import { Header, Footer } from '../components/layout';
import { LeftSidebar } from '../components/sidebar';
import { TimelinePanel } from '../components/timeline';
import { RightSidebar } from '../components/metrics';

export function Dashboard() {
  return (
    <div className="h-screen flex flex-col overflow-hidden selection:bg-primary selection:text-black">
      <Header />
      <main className="flex-1 flex overflow-hidden min-h-0">
        <LeftSidebar />
        <TimelinePanel />
        <RightSidebar />
      </main>
      <Footer />
    </div>
  );
}
