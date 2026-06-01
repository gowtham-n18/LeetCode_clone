FROM python:3.11-slim

WORKDIR /app

# Install required languages for code execution
RUN apt-get update && apt-get install -y \
    openjdk-17-jdk \
    g++ \
    nodejs \
    npm \
    && rm -rf /var/lib/apt/lists/*

# Copy execution scripts
COPY runner.py /app/
COPY scripts/ /app/scripts/

# Set resource limits
ENV MEMORY_LIMIT=256M \
    CPU_LIMIT=1 \
    TIME_LIMIT=30s

EXPOSE 5000

CMD ["python", "runner.py"]
