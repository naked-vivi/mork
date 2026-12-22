import { AuthTestimonial } from "@/app/_components/auth/auth-testimonial";
import { DashboardMockup } from "@/app/_components/auth/dashboard-mockup";
import { FlutedBackdrop } from "@/app/_components/auth/fluted-backdrop";

export function AuthShowcase() {
  return (
    <aside
      aria-label="About Mork"
      className="relative flex min-h-[640px] flex-col overflow-hidden rounded-md bg-linear-to-b from-black to-white text-white lg:min-h-0 dark:to-[#050505]"
    >
      <FlutedBackdrop />
      <div className="relative z-10 px-8 pt-12 sm:px-12 lg:px-14 lg:pt-14 xl:px-16 xl:pt-16">
        <AuthTestimonial />
      </div>
      <div className="relative z-10 mt-12 min-h-[280px] flex-1">
        <DashboardMockup />
      </div>
    </aside>
  );
}
