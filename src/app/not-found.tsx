import Link from "next/link";
import { Mark } from "@/components/Logo";
import { ArrowRight } from "@/components/Icons";

export default function NotFound() {
  return (
    <section className="grain blueprint relative flex min-h-[90svh] items-center overflow-hidden bg-navy-deep px-5 pt-32 pb-20 text-paper">
      <div className="mx-auto max-w-2xl text-center">
        <Mark tone="light" className="mx-auto h-14 w-auto" />
        <p className="numeral mt-10 text-2xl text-amber">Error 404</p>
        <h1 className="display mt-4 text-[clamp(2.6rem,6vw,4.8rem)]">
          This address <em className="text-amber-soft">couldn’t be verified.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md leading-relaxed text-paper/70">
          The page you’re looking for may have moved. Let’s get you back on solid ground.
        </p>
        <Link href="/" className="btn btn-amber mt-10">
          Return Home <ArrowRight />
        </Link>
      </div>
    </section>
  );
}
