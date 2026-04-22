"use client";

import { useMemo, useRef, useState, type ChangeEvent } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "motion/react";
import { DAY_ORDER } from "@/lib/days";
import { describeImportedDay, parseTaskImport } from "@/lib/taskImport";
import { useWeeklyStore } from "@/store/useWeeklyStore";

function buildFeedback(tasks: number, days: number) {
  const taskLabel = tasks === 1 ? "tarefa importada" : "tarefas importadas";
  const dayLabel = days === 1 ? "dia" : "dias";
  return `${tasks} ${taskLabel} em ${days} ${dayLabel}.`;
}

export function TaskImporter() {
  const importTasks = useWeeklyStore((state) => state.importTasks);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [raw, setRaw] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const preview = useMemo(() => parseTaskImport(raw), [raw]);
  const totalTasks = preview.entries.length;
  const daysWithTasks = DAY_ORDER.filter(
    (day) => preview.byDay[day].length > 0
  ).length;

  function openModal() {
    setIsOpen(true);
  }

  function closeModal() {
    setIsOpen(false);
  }

  function clearDraft() {
    setRaw("");
    setFileName(null);
  }

  async function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const text = await file.text();
    setRaw(text);
    setFileName(file.name);
    event.target.value = "";
  }

  function handleImport() {
    if (totalTasks === 0) return;
    importTasks(preview.entries);
    setFeedback(buildFeedback(totalTasks, daysWithTasks));
    clearDraft();
    closeModal();
  }

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="card-glow mb-8 rounded-[28px] border border-shark/15 bg-deep/60 p-5 shadow-card backdrop-blur-sm"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-shark-soft">
              ▸ Operação em lote
            </p>
            <h3 className="mt-2 text-xl font-semibold text-foam-white">
              Importe todas as tarefas da semana de uma só vez.
            </h3>
            <p className="mt-2 max-w-2xl text-sm text-steel">
              Cole o conteúdo em texto simples ou envie um arquivo <code className="rounded bg-shark/10 px-1.5 py-0.5 text-shark-soft">.txt</code> no formato esperado para distribuir tudo pelos dias corretos.
            </p>
            <AnimatePresence>
              {feedback && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="mt-3 rounded-xl border border-cyan/20 bg-cyan/10 px-3 py-2 text-sm text-cyan"
                >
                  {feedback}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="/tarefas-modelo.txt"
              download
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-sm text-steel transition-all hover:border-shark/25 hover:bg-white/5 hover:text-foam"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 2v8m0 0-3-3m3 3 3-3M3 12h10" />
              </svg>
              baixar modelo
            </a>
            <button
              type="button"
              onClick={openModal}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-xl bg-shark px-4 py-2.5 text-sm font-medium text-white shadow-glow transition-all hover:bg-shark-deep hover:shadow-glow-intense"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 8h12M8 2v12" />
              </svg>
              importar tarefas
            </button>
          </div>
        </div>
      </motion.section>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-abyss/80 p-4 backdrop-blur-sm"
            onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              role="dialog"
              aria-modal="true"
              aria-labelledby="task-importer-title"
              className="glass relative w-full max-w-5xl overflow-hidden rounded-[28px] shadow-card-today"
            >
              {/* Top accent */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-shark to-transparent" />

              <div className="border-b border-white/10 px-6 py-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-shark-soft">
                      ▸ Importação em lote
                    </p>
                    <h3
                      id="task-importer-title"
                      className="mt-2 text-2xl font-semibold text-foam-white"
                    >
                      Shark Mindset para a semana inteira
                    </h3>
                    <p className="mt-2 max-w-2xl text-sm text-steel">
                      O parser reconhece linhas com dias da semana em português e adiciona cada item iniciado por <code className="rounded bg-shark/10 px-1 text-shark-soft">-</code> ao dia correspondente.
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept=".txt,text/plain"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="focus-ring rounded-xl border border-white/10 px-4 py-2 text-sm text-steel transition-colors hover:border-shark/25 hover:bg-white/5 hover:text-foam"
                    >
                      enviar arquivo .txt
                    </button>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="focus-ring rounded-xl border border-white/10 px-4 py-2 text-sm text-steel transition-colors hover:border-magenta/25 hover:bg-magenta/10 hover:text-foam"
                    >
                      fechar
                    </button>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-steel-dark">
                  <a
                    href="/tarefas-modelo.txt"
                    download
                    className="text-cyan transition-colors hover:text-cyan-soft"
                  >
                    baixar arquivo modelo
                  </a>
                  {fileName && <span>arquivo carregado: {fileName}</span>}
                  {!fileName && raw && <span>conteúdo colado manualmente</span>}
                </div>
              </div>

              <div className="grid gap-6 px-6 py-6 lg:grid-cols-[1.2fr_0.8fr]">
                <div className="space-y-3">
                  <label
                    htmlFor="task-import-text"
                    className="font-mono text-[10px] uppercase tracking-[0.24em] text-shark-soft"
                  >
                    Conteúdo bruto
                  </label>
                  <textarea
                    id="task-import-text"
                    value={raw}
                    onChange={(event) => {
                      setRaw(event.target.value);
                      setFileName(null);
                    }}
                    placeholder={"segunda\n- Fechar proposta\n- Revisar sprint\nterça\n- Alinhar time"}
                    className="min-h-[320px] w-full rounded-2xl border border-white/10 bg-abyss/70 px-4 py-4 text-sm leading-6 text-foam outline-none transition-colors placeholder:text-steel-dark focus:border-shark/40 focus:ring-1 focus:ring-shark/20"
                  />
                </div>

                <div className="space-y-4">
                  <div className="rounded-2xl border border-white/10 bg-abyss/60 p-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-shark-soft">
                      Prévia
                    </p>
                    <div className="mt-3 flex items-end gap-4">
                      <div>
                        <div className="text-3xl font-semibold text-foam-white num-tabular">
                          {totalTasks}
                        </div>
                        <div className="text-xs uppercase tracking-[0.18em] text-steel-dark">
                          tarefas
                        </div>
                      </div>
                      <div>
                        <div className="text-3xl font-semibold text-cyan num-tabular">
                          {daysWithTasks}
                        </div>
                        <div className="text-xs uppercase tracking-[0.18em] text-steel-dark">
                          dias
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="max-h-[280px] space-y-3 overflow-y-auto pr-1 scrollbar-thin">
                    {DAY_ORDER.map((day) => {
                      const items = preview.byDay[day];
                      if (items.length === 0) return null;

                      return (
                        <div
                          key={day}
                          className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                        >
                          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-shark-soft">
                            {describeImportedDay(day)}
                          </p>
                          <ul className="mt-3 space-y-2 text-sm text-foam">
                            {items.map((item, index) => (
                              <li
                                key={`${day}-${index}`}
                                className="rounded-xl bg-abyss/50 px-3 py-2"
                              >
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      );
                    })}

                    {totalTasks === 0 && (
                      <div className="rounded-2xl border border-dashed border-white/10 px-4 py-8 text-center text-sm text-steel-dark">
                        Nenhuma tarefa válida detectada ainda.
                      </div>
                    )}
                  </div>

                  {preview.ignoredLines.length > 0 && (
                    <div className="rounded-2xl border border-magenta/20 bg-magenta/10 p-4">
                      <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-magenta-soft">
                        Linhas ignoradas
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-steel">
                        {preview.ignoredLines.slice(0, 6).map((line, index) => (
                          <li
                            key={`${line}-${index}`}
                            className="rounded-xl bg-abyss/40 px-3 py-2"
                          >
                            {line}
                          </li>
                        ))}
                      </ul>
                      {preview.ignoredLines.length > 6 && (
                        <p className="mt-2 text-xs text-steel-dark">
                          + {preview.ignoredLines.length - 6} linhas adicionais.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm text-steel">
                  Formato esperado: linha com o dia, depois tarefas iniciadas por <code className="rounded bg-shark/10 px-1 text-shark-soft">-</code>.
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={clearDraft}
                    className="focus-ring rounded-xl border border-white/10 px-4 py-2 text-sm text-steel transition-colors hover:border-white/20 hover:bg-white/5 hover:text-foam"
                  >
                    limpar
                  </button>
                  <button
                    type="button"
                    onClick={handleImport}
                    disabled={totalTasks === 0}
                    className={clsx(
                      "focus-ring rounded-xl px-4 py-2 text-sm font-medium text-white transition-all",
                      totalTasks === 0
                        ? "cursor-not-allowed bg-shark/40"
                        : "bg-shark shadow-glow hover:bg-shark-deep hover:shadow-glow-intense"
                    )}
                  >
                    importar {totalTasks > 0 ? `(${totalTasks})` : ""}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
