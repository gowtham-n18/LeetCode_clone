FROM openjdk:17-jdk-slim

WORKDIR /app

# Accept build arguments
ARG SERVICE_NAME
ARG JAR_FILE

# Copy the JAR file
COPY ${JAR_FILE} app.jar

# Set default port (can be overridden)
ENV SERVER_PORT=8080

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
