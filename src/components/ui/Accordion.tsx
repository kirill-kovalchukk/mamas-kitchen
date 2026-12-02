import { Plus } from "lucide-react";

export function AccordionItem({
  title,
  icon,
  defaultOpen = false,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  return (
    <details
      open={defaultOpen}
      className="group border-b border-line first:border-t"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-base font-semibold transition-colors hover:text-brand [&::-webkit-details-marker]:hidden">
        <span className="flex items-center gap-3">
          {icon}
          {title}
        </span>
        <Plus className="h-5 w-5 shrink-0 text-brand transition-transform duration-300 group-open:rotate-45" />
      </summary>
      <div className="animate-fade-in pb-5">{children}</div>
    </details>
  );
}