# Root developer command surface for the nested Rust workspace.

default:
    @just --list

# Check Rust formatting without changing files.
fmt:
    cargo fmt --manifest-path workspace/Cargo.toml --all -- --check

# Print Cargo workspace metadata.
metadata:
    cargo metadata --manifest-path workspace/Cargo.toml

# Compile every workspace package.
check:
    cargo check --manifest-path workspace/Cargo.toml --workspace

# Run tests for every workspace package.
test:
    cargo test --manifest-path workspace/Cargo.toml --workspace
