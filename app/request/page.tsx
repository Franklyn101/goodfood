import type { Metadata } from "next";
import RequestForm from "@/components/RequestForm";

export const metadata: Metadata = {
  title: "Request an item | GoodFood",
  description: "Can't find it in the shop? Tell GoodFood what you need from the South South and we will source it.",
};

export default function RequestPage() {
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[1fr_1.2fr]">
      <div>
        <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1]">
          Not in the shop? <span className="italic text-gold">Ask us.</span>
        </h1>
        <p className="mt-6 text-lg text-muted">
          Our buyers are in the markets of Calabar, Uyo, Warri, Benin, Port Harcourt and Yenagoa every week. If it is sold there, tell us what you need and we will find it, price it and send it.
        </p>
      </div>
      <div className="rounded-[2rem] bg-paper p-6 sm:p-10">
        <RequestForm />
      </div>
    </div>
  );
}
