import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { LunarCalendar } from "@/components/calendar/LunarCalendar";
import type { Metadata } from "next";
import { siteUrl } from "../site-url";

export const metadata: Metadata = {
  title: "Lunar Calendar",
  description:
    "Browse Moon phases by month and select a local calendar date to see its illumination, age, and nearby major phases.",
  ...(siteUrl ? { alternates: { canonical: "/calendar" } } : {}),
};

export default function CalendarPage() {
  return (
    <main
      id="main-content"
      className="relative isolate grid grow grid-cols-1 content-center py-10 sm:py-14 bg-[url('/images/bg-calendar.png')] bg-cover bg-center bg-fixed"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-background/30"
      />
      <Container className="relative z-[1]">
        <div className="relative z-[1] mb-8">
          <SectionHeading
            eyebrow="Calendar"
            level="h1"
            title="Monthly lunar calendar"
            description="Select a date to update phase, illumination, age, and surrounding major phases."
          />
        </div>
        <LunarCalendar />
      </Container>
    </main>
  );
}
