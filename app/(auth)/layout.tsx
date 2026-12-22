export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <main id="main" className="no-scrollbar relative h-dvh overflow-y-auto">
      {children}
    </main>
  );
}
