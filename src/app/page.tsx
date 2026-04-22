import { WeekBoard } from "@/components/WeekBoard";
import { WeeklyHeader } from "@/components/WeeklyHeader";
import { Masthead } from "@/components/Masthead";
import { TaskImporter } from "@/components/TaskImporter";
import { TaskTemplateBootstrap } from "@/components/TaskTemplateBootstrap";
import { loadDefaultTaskEntries } from "@/lib/defaultTasks";
import { HeroSection } from "@/components/HeroSection";
import { Footer } from "@/components/Footer";

export const dynamic = "force-dynamic";

export default async function Page() {
  const defaultEntries = await loadDefaultTaskEntries();

  return (
    <>
      <HeroSection />

      <main className="relative mx-auto flex max-w-[1500px] flex-col px-6 pb-24 pt-0 sm:px-10 lg:px-14">
        {/* Underwater caustic light overlay */}
        <div className="pointer-events-none fixed inset-0 z-0 caustics-overlay opacity-[0.03]" />

        {/* Floating bubbles */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
          <div className="bubble bubble-1" />
          <div className="bubble bubble-2" />
          <div className="bubble bubble-3" />
          <div className="bubble bubble-4" />
          <div className="bubble bubble-5" />
        </div>

        <div className="relative z-10">
          <TaskTemplateBootstrap entries={defaultEntries} />
          <Masthead />
          <WeeklyHeader />
          <TaskImporter />
          <WeekBoard />
          <Footer />
        </div>
      </main>
    </>
  );
}
