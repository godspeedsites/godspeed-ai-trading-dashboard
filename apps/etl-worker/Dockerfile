FROM python:3.13-slim

WORKDIR /app

COPY pyproject.toml ./
COPY src ./src

RUN pip install --no-cache-dir -e .

# No jobs wired up yet (Phase 1+) — idle so the service boots cleanly in compose.
CMD ["sleep", "infinity"]
