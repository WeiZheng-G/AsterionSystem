
#!/usr/bin/env bash

set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$ROOT_DIR/backend/demo"
FRONTEND_DIR="$ROOT_DIR/frontend/my-app"

BACKEND_PID=""
FRONTEND_PID=""

# Database configuration
DB_NAME="asterion"
DB_USER="Asterion"
DB_HOST="localhost"
DB_PORT="5432"

cleanup() {
    echo
    echo "Stopping AsterionSystem..."

    [[ -n "$BACKEND_PID" ]] && kill "$BACKEND_PID" 2>/dev/null || true
    [[ -n "$FRONTEND_PID" ]] && kill "$FRONTEND_PID" 2>/dev/null || true

    wait 2>/dev/null || true
    echo "AsterionSystem stopped."
}

trap cleanup EXIT INT TERM

# Check prerequisites
for command in java node npm psql pg_isready; do
    if ! command -v "$command" >/dev/null 2>&1; then
        echo "Error: $command is not installed."
        exit 1
    fi
done

# Check frontend dependencies
if [[ ! -d "$FRONTEND_DIR/node_modules" ]]; then
    echo "Error: Frontend dependencies are missing."
    echo "Run your initialization script first."
    exit 1
fi

# Database connection
echo "Connecting to PostgreSQL..."

if ! pg_isready -h "$DB_HOST" -p "$DB_PORT" >/dev/null 2>&1; then
    echo "Error: PostgreSQL is not running."
    exit 1
fi

read -rsp "Database password for $DB_USER: " DB_PASSWORD
echo

export PGPASSWORD="$DB_PASSWORD"

if ! psql \
    -h "$DB_HOST" \
    -p "$DB_PORT" \
    -U "$DB_USER" \
    -d "$DB_NAME" \
    -c "SELECT 1;" >/dev/null 2>&1; then

    echo "Error: Database connection failed."
    unset PGPASSWORD DB_PASSWORD
    exit 1
fi

echo "Database connected successfully."

# Spring Boot uses DB_PASSWORD
export DB_PASSWORD

unset PGPASSWORD

# Start backend
echo
echo "Starting Spring Boot backend..."

cd "$BACKEND_DIR"

if [[ -f "./mvnw" ]]; then
    chmod +x ./mvnw
    ./mvnw spring-boot:run &
elif command -v mvn >/dev/null 2>&1; then
    mvn spring-boot:run &
else
    echo "Error: Maven or Maven Wrapper is required."
    exit 1
fi

BACKEND_PID=$!

# Start frontend
echo "Starting React frontend..."

cd "$FRONTEND_DIR"

npm run dev &
FRONTEND_PID=$!

echo
echo "===================================="
echo " AsterionSystem is starting"
echo "===================================="
echo " Database:  $DB_NAME"
echo " Backend:   http://localhost:8080"
echo " Frontend:  http://localhost:5173"
echo
echo "Press Ctrl+C to stop both services."

wait
