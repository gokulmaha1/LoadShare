FROM node:18-bullseye

# Install MySQL and Supervisor
RUN apt-get update && apt-get install -y \
    default-mysql-server \
    supervisor \
    dumb-init \
    && rm -rf /var/lib/apt/lists/*

# Setup MySQL
RUN mkdir -p /var/run/mysqld && chown -R mysql:mysql /var/run/mysqld
RUN mkdir -p /var/lib/mysql && chown -R mysql:mysql /var/lib/mysql

# Setup Backend
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Setup Supervisor
COPY supervisord.conf /etc/supervisor/conf.d/supervisord.conf

# Setup Init Script
COPY start.sh /start.sh
RUN chmod +x /start.sh

# Environment Variables
ENV DB_HOST=localhost
ENV DB_PORT=3306
ENV DB_USERNAME=loadshare
# ENV DB_PASSWORD=password 
ENV DB_NAME=loadshare

EXPOSE 3000 3306

ENTRYPOINT ["/usr/bin/dumb-init", "--"]
CMD ["/start.sh"]
