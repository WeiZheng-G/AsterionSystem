
#!/usr/bin/env bash

set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$ROOT_DIR/backend/demo"
FRONTEND_DIR="$ROOT_DIR/frontend/my-app"

# Database configuration
DB_NAME="asterion"
DB_USER="postgres"
DB_HOST="localhost"
DB_PORT="5432"

echo "===================================="
echo " AsterionSystem Initialization"
echo "===================================="

# Check prerequisites
for command in java node npm psql createdb; do
    if ! command -v "$command" >/dev/null 2>&1; then
        echo "ERROR: $command is not installed."
        exit 1
    fi
done

# Check versions
java -version
node --version
npm --version

# Database initialization
echo
echo "Initializing PostgreSQL..."

if ! pg_isready -h "$DB_HOST" -p "$DB_PORT"; then
    echo "ERROR: PostgreSQL is not running."
    exit 1
fi

# Ask for database password
read -rsp "PostgreSQL password for $DB_USER: " PGPASSWORD
echo
export PGPASSWORD

# Create database if it does not exist
if ! psql -h "$DB_HOST" -p "$DB_PORT" \
    -U "$DB_USER" -d postgres \
    -tAc "SELECT 1 FROM pg_database WHERE datname='$DB_NAME'" \
    | grep -q 1; then

    createdb -h "$DB_HOST" -p "$DB_PORT" \
        -U "$DB_USER" "$DB_NAME"

    echo "Database created: $DB_NAME"
else
    echo "Database already exists: $DB_NAME"
fi

# Execute SQL initialization files
SQL_DIR="$BACKEND_DIR/src/main/resources/sql"

if [[ -d "$SQL_DIR" ]]; then
    for sql_file in "$SQL_DIR"/*.sql; do
        [[ -f "$sql_file" ]] || continue

        echo "Executing: $(basename "$sql_file")"

        psql -h "$DB_HOST" -p "$DB_PORT" \
            -U "$DB_USER" -d "$DB_NAME" \
            -v ON_ERROR_STOP=1 \
            -f "$sql_file"
    done
fi

unset PGPASSWORD

# Backend dependencies
echo
echo "Installing backend dependencies..."

cd "$BACKEND_DIR"

if [[ -f "./mvnw" ]]; then
    chmod +x ./mvnw
    ./mvnw dependency:go-offline
elif command -v mvn >/dev/null 2>&1; then
    mvn dependency:go-offline
else
    echo "ERROR: Maven is not installed."
    exit 1
fi

# Frontend dependencies
echo
echo "Installing frontend dependencies..."

cd "$FRONTEND_DIR"

if [[ -f "package-lock.json" ]]; then
    npm ci
else
    npm install
fi

echo
echo "===================================="
echo " Initialization completed!"
echo " Run ./run.sh to start AsterionSystem."
echo "===================================="
