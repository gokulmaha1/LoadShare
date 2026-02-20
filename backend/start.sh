#!/bin/bash
set -e

# Start MySQL in background to initialize
echo "Starting MySQL for initialization..."
/usr/sbin/mysqld --user=mysql --daemonize --skip-networking --socket=/var/run/mysqld/mysqld.sock

# Wait for MySQL to be ready
echo "Waiting for MySQL to start..."
while ! mysqladmin ping -h localhost --silent; do
    sleep 1
done

# Create Database and User if not exists
echo "Configuring Database..."
mysql -u root -e "CREATE DATABASE IF NOT EXISTS loadshare;"
mysql -u root -e "CREATE USER IF NOT EXISTS 'loadshare'@'%' IDENTIFIED BY 'password';"
mysql -u root -e "GRANT ALL PRIVILEGES ON loadshare.* TO 'loadshare'@'%';"
mysql -u root -e "FLUSH PRIVILEGES;"

# Stop the temporary MySQL instance
echo "Stopping temporary MySQL..."
mysqladmin -u root shutdown

# Start Supervisor (which starts MySQL and Node)
echo "Starting Supervisor..."
exec /usr/bin/supervisord -c /etc/supervisor/conf.d/supervisord.conf
