FROM python:3.11-slim

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1

# needed for psycopg2 etc.
RUN apt-get update && apt-get install -y --no-install-recommends \
    build-essential libpq-dev && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /app

COPY requirements.txt /app/requirements.txt
RUN pip install --upgrade pip && \
    pip install --no-cache-dir -r requirements.txt

COPY . /app

# Render provides $PORT; bind to it
ENV PORT=8000
CMD ["gunicorn","-k","uvicorn.workers.UvicornWorker","-w","2","-t","600","-b","0.0.0.0:${PORT}","app.main:app"]
