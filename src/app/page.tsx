import { WeekBoard } from "@/components/WeekBoard";
import { WeeklyHeader } from "@/components/WeeklyHeader";
import { Masthead } from "@/components/Masthead";
import { TaskImporter } from "@/components/TaskImporter";
import { TaskTemplateBootstrap } from "@/components/TaskTemplateBootstrap";
import { loadDefaultTaskEntries } from "@/lib/defaultTasks";
import Image from "next/image";

export const dynamic = "force-dynamic";

export default async function Page() {
  const defaultEntries = await loadDefaultTaskEntries();

  return (
    <main className="relative mx-auto flex min-h-screen max-w-[1500px] flex-col px-6 pb-24 pt-0 sm:px-10 lg:px-14">
      {/* Hero background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden">
        <Image
          src="/shark-hero.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-abyss/30 via-abyss/70 to-abyss" />
      </div>

      <div className="relative z-10">
        <TaskTemplateBootstrap entries={defaultEntries} />
        <Masthead />
        <WeeklyHeader />
        <TaskImporter />
        <WeekBoard />
        <footer className="mt-20 flex flex-col items-center gap-1 text-center">
          <div className="dotted-divider h-[6px] w-40" />
          <p className="mt-4 font-sans text-sm text-steel">
            &mdash; SHK GROUP &middot; Software &middot; Hub &middot; Knowledge &mdash;
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel-dark">
            salvo no seu navegador &middot; 100% offline
          </p>
        </footer>
      </div>
    </main>
  );
}
