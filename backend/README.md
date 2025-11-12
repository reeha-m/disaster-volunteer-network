
# Real-Time Disaster Volunteer Network - Backend (Spring Boot)

## Setup
1. Java 17+ and Maven.
2. Create MySQL database `volunteerdb` and update `application.properties`.
3. Run: mvn spring-boot:run
4. Endpoints:
   - POST /api/volunteers/upsert
   - GET  /api/volunteers/list
   - WebSocket STOMP endpoint: /ws-volunteers (topic: /topic/volunteers)
