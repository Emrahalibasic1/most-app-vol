import type { ReactNode } from "react";

type Props = {
  id?: string;
  title: string;
  description?: string;
  children: ReactNode;
};

function SectionCard({ id, title, description, children }: Props) {
  return (
    <section
      id={id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900"
    >
      <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">{title}</h2>
      {description && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{description}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

export default SectionCard;