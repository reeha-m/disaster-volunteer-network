
# Real-Time Disaster Volunteer Network

Full-stack example with:
- Spring Boot backend (WebSockets + REST) + MySQL
- React frontend with real-time updates via STOMP over SockJS

How to run:
1. Create MySQL database `volunteerdb`
2. Update backend/src/main/resources/application.properties with DB credentials
3. Run backend: mvn spring-boot:run
4. Run frontend: npm install && npm start
