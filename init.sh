
#!/usr/bin/env bash

set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$ROOT_DIR/backend/demo"
FRONTEND_DIR="$ROOT_DIR/frontend/my-app"

echo "===================================="
echo " AsterionSystem Initialization"
echo "===================================="

# Check prerequisites
check_command() {
    if ! command -v "$1" >/dev/null 2>&1; then
        echo "ERROR: $1 is not installed."
        exit 1
    fi
    echo "$1: OK"
}

check_command java
check_command node
check_command npm

# Check Java
echo
echo "Checking Java version..."
java -version

# Check Node.js
echo
echo "Checking Node.js version..."
node --version
npm --version

# Initialize backend
echo
echo "Initializing Spring Boot backend..."

cd "$BACKEND_DIR"

if [[ -f "./mvnw" ]]; then
    chmod +x ./mvnw
    ./mvnw dependency:go-offline
elif command -v mvn >/dev/null 2>&1; then
    mvn dependency:go-offline
else
    echo "ERROR: Maven or Maven Wrapper is required."
    exit 1
fi

# Initialize frontend
echo
echo "Initializing React frontend..."

cd "$FRONTEND_DIR"

if [[ -f "package-lock.json" ]]; then
    npm ci
else
    npm install
fi

# PostgreSQL check
echo
if command -v pg_isready >/dev/null 2>&1; then
    if pg_isready; then
        echo "PostgreSQL: Available"
    else
        echo "WARNING: PostgreSQL is not currently available."
    fi
else
    echo "WARNING: pg_isready not found. PostgreSQL status not checked."
fi

echo
echo "===================================="
echo " Initialization completed!"
echo " Run ./run.sh to start the system."
echo "===================================="
