import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { HullMark } from "@/components/hull-mark";
import { appName, gitConfig } from "./shared";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold tracking-tight text-fd-foreground">
          <HullMark className="size-8 shrink-0" />
          <span>{appName}</span>
        </span>
      ),
    },
    githubUrl: `https://github.com/${gitConfig.user}/${gitConfig.repo}`,
  };
}
