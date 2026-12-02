# Hull

Ship signed GPUI desktop apps.

Hull is an early-stage project for developers building Rust desktop apps with GPUI. It aims to make the difficult last mile—packaging, signing, distributing updates, and upgrading safely—repeatable across macOS and Windows.

## The problem

Building a GPUI app is only part of shipping it. Producing platform-ready installers, handling signing, and delivering safe updates require separate release plumbing. Hull focuses on that distribution problem rather than adding another UI component library.

## Status

Hull is at version `0.0.1`, an initial pre-release scaffold. It is not installable yet; the CLI, CI action, and hosted service are still being designed and built.

## Install

There is no released CLI or install command yet. Installation instructions will be added when a usable release exists.

## Quickstart

There is no runnable quickstart yet. The planned workflow is centered on:

```text
hull init
hull sign
hull ship
```

These commands are design targets, not available commands in the current repository.

## Open-core boundary

- **Open source:** the Hull CLI and CI action.
- **Closed source:** the hosted signing and update service.

The README will stay at project-brief level. Detailed command reference, configuration, signing setup, CI integration, update behavior, and architecture will belong in the future documentation site.
