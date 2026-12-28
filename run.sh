
#!/usr/bin/env bash

set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$ROOT_DIR/backend/demo"
FRONTEND_DIR="$ROOT_DIR/frontend/my-app"

BACKEND_PID=""
FRONTEND_PID=""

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
for command in java node npm; do
    if ! command -v "$command" >/dev/null 2>&1; then
        echo "Error: $command is not installed."
        exit 1
    fi
done

if [[ ! -d "$FRONTEND_DIR/node_modules" ]]; then
    echo "Error: Frontend dependencies are missing."
    echo "Run your initialization script first."
    exit 1
fi

# Start backend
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
echo " Backend:  http://localhost:8080"
echo " Frontend: http://localhost:5173"
echo
echo "Press Ctrl+C to stop both services."

wait
