
#!/usr/bin/env bash

set -e

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BACKEND_DIR="$ROOT_DIR/backend/demo"
FRONTEND_DIR="$ROOT_DIR/frontend/my-app"

# Database configuration
DB_NAME="asterion"
DB_USER="Asterion"
DB_HOST="localhost"
DB_PORT="5432"

# PostgreSQL administrator
PG_ADMIN="postgres"

echo "===================================="
echo " AsterionSystem Initialization"
echo "===================================="

# Check prerequisites
for command in java node npm psql createdb pg_isready; do
    if ! command -v "$command" >/dev/null 2>&1; then
        echo "ERROR: $command is not installed."
        exit 1
    fi
done

# Check versions
java -version
node --version
npm --version


# PostgreSQL initialization
echo
echo "Initializing PostgreSQL..."

for command in sudo psql createdb pg_isready; do
    if ! command -v "$command" >/dev/null 2>&1; then
        echo "ERROR: $command is not installed."
        exit 1
    fi
done

if ! pg_isready -h "$DB_HOST" -p "$DB_PORT"; then
    echo "ERROR: PostgreSQL is not running."
    exit 1
fi

# Check local administrator access
if ! sudo -u postgres psql -d postgres -c '\q' >/dev/null 2>&1; then
    echo "ERROR: Cannot access PostgreSQL as local administrator."
    exit 1
fi

# Application database password
read -rsp "Set password for PostgreSQL user ($DB_USER): " DB_PASSWORD
echo

# Create or update application user
sudo -u postgres psql -d postgres \
    -v ON_ERROR_STOP=1 \
    -v db_user="$DB_USER" \
    -v db_password="$DB_PASSWORD" <<'SQL'
SELECT format('CREATE USER %I WITH PASSWORD %L', :'db_user', :'db_password')
WHERE NOT EXISTS (
    SELECT 1 FROM pg_roles WHERE rolname = :'db_user'
)
\gexec

SELECT format('ALTER USER %I WITH PASSWORD %L', :'db_user', :'db_password')
\gexec
SQL

echo "PostgreSQL user configured: $DB_USER"

# Create database if it does not exist
DB_EXISTS=$(sudo -u postgres psql -d postgres \
    -tAc "SELECT 1 FROM pg_database WHERE datname='$DB_NAME'")

if [[ "$DB_EXISTS" != "1" ]]; then
    sudo -u postgres createdb -O "$DB_USER" "$DB_NAME"
    echo "Database created: $DB_NAME"
else
    echo "Database already exists: $DB_NAME"
    sudo -u postgres psql -d postgres \
        -c "ALTER DATABASE \"$DB_NAME\" OWNER TO \"$DB_USER\""
fi

echo "PostgreSQL initialization completed."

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

unset DB_PASSWORD

echo
echo "===================================="
echo " Initialization completed!"
echo " Run ./run.sh to start AsterionSystem."
echo "===================================="
