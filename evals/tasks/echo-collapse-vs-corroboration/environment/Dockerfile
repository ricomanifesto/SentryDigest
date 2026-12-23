FROM python:3.11-slim@sha256:4057d02a202f69bfbfe10f65300519f612eb00fc595b8499f77d3cfe5b1b9fd4

RUN useradd --create-home --shell /bin/bash agent \
    && mkdir -p /workspace/bundle /workspace/output \
    && chown -R agent:agent /workspace

COPY --chown=agent:agent bundle/ /workspace/bundle/

USER agent
WORKDIR /workspace
