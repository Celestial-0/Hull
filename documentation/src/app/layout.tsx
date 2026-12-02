import { RootProvider } from "fumadocs-ui/provider/next";
import "./global.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Hull | Release tools for GPUI apps",
    template: "%s | Hull",
  },
  description:
    "Hull is an early-stage project for packaging, signing, and updating Rust and GPUI desktop apps.",
};

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="font-sans" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
