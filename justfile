# Common project tasks. Run `just` to list them.
# Install just: `uv tool install rust-just` or `sudo apt install just`

# List available recipes
default:
    @just --list

# One-time setup: Node version, packages, and git hooks
setup:
    -mise install
    npm ci
    pre-commit install --hook-type pre-commit --hook-type commit-msg

# Start the dev server at http://localhost:4321
dev:
    npm run dev

# Build the site into dist/
build:
    npm run build

# Build the site, then serve it from dist/
preview: build
    npm run preview

# Format all files and auto-fix lint issues
fmt:
    npm run format
    npm run lint:fix

# Run all checks: format, lint, types, spelling, Markdown
check:
    npm run format:check
    npm run lint
    npm run check
    pre-commit run typos --all-files
    pre-commit run markdownlint-cli2 --all-files

# Run every pre-commit hook against every file
pre-commit:
    pre-commit run --all-files

alias hooks := pre-commit

# Update git hook versions
update-hooks:
    pre-commit autoupdate
