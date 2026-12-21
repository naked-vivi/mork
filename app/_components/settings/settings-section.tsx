type SettingsSectionProps = {
  id: string;
  title: string;
  description: string;
  children: React.ReactNode;
};

export function SettingsSection({ id, title, description, children }: SettingsSectionProps) {
  return (
    <section aria-labelledby={id} className="grid gap-6 border-b pb-8 last:border-b-0 md:grid-cols-[16rem_1fr]">
      <div className="flex flex-col gap-1.5">
        <h2 id={id} className="text-sm font-medium">
          {title}
        </h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      <div className="flex flex-col gap-4">{children}</div>
    </section>
  );
}
