import Link from "next/link";
import { HullMark } from "@/components/hull-mark";

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 md:px-10">
      <section className="grid min-h-[calc(100svh-4rem)] items-center gap-14 py-14 md:grid-cols-[1.05fr_0.95fr] md:gap-16 md:py-20">
        <div className="max-w-2xl space-y-8">
          <div className="flex items-center gap-3">
            <HullMark className="size-11 shrink-0 text-fd-foreground" />
            <div>
              <p className="text-xl font-medium tracking-tight">Hull</p>
              <p className="text-sm text-fd-muted-foreground">
                Early development
              </p>
            </div>
          </div>
          <div className="space-y-5">
            <h1 className="text-5xl font-medium leading-[1.06] tracking-tight md:text-7xl">
              Release tools for Rust and GPUI desktop apps.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-fd-muted-foreground">
              Hull is planned to make packaging, signing, and updates repeatable
              across macOS and Windows.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/docs"
              className="rounded-lg bg-fd-primary px-5 py-3 text-sm font-medium text-fd-primary-foreground transition-colors hover:bg-hull-action-hover active:bg-hull-action-active"
            >
              Read the overview
            </Link>
            <Link
              href="/docs/status"
              className="rounded-lg border border-fd-border px-5 py-3 text-sm font-medium text-fd-foreground transition-colors hover:bg-fd-accent"
            >
              Read the status
            </Link>
          </div>
        </div>

        <aside
          aria-label="Planned release workflow"
          className="hull-workflow rounded-xl p-7 text-white md:p-9"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/20 pb-5">
            <h2 className="text-lg font-medium">Planned release workflow</h2>
            <span className="size-2.5 rounded-full bg-[#f0a181]" />
          </div>
          <ol className="divide-y divide-white/20">
            {["Package the app", "Sign the artifacts", "Publish updates"].map(
              (step, index) => (
                <li
                  className="flex items-center justify-between gap-4 py-5"
                  key={step}
                >
                  <span className="flex items-center gap-4">
                    <span className="font-mono text-xs text-[#f4b092]">
                      0{index + 1}
                    </span>
                    <span className="text-base">{step}</span>
                  </span>
                  <span className="text-sm text-white/65">Planned</span>
                </li>
              ),
            )}
          </ol>
          <p className="border-t border-white/20 pt-5 text-sm text-white/75">
            Target platforms: macOS and Windows
          </p>
        </aside>
      </section>

      <section className="grid gap-8 border-t border-fd-border py-10 md:grid-cols-3 md:gap-10 md:py-12">
        <div className="space-y-2">
          <h2 className="font-medium">Packaging</h2>
          <p className="text-sm leading-6 text-fd-muted-foreground">
            Turn a Rust/GPUI build into a platform-ready installer.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="font-medium">Signing</h2>
          <p className="text-sm leading-6 text-fd-muted-foreground">
            Include artifact signing in a repeatable release process.
          </p>
        </div>
        <div className="space-y-2">
          <h2 className="font-medium">Updates</h2>
          <p className="text-sm leading-6 text-fd-muted-foreground">
            Deliver releases with a defined upgrade path.
          </p>
        </div>
      </section>
    </main>
  );
}
