
# Machine Maintenance Scheduler (Microservices)

## Architecture
- Machine Service (Port 4000)
- Task Service (Port 5000)
- MongoDB

--------------------------------------------

# Setup Instructions

1. Install Node.js and MongoDB
2. Start MongoDB service
3. Navigate to machine-service
   npm install
   npm start

4. Navigate to task-service
   npm install
   npm start

--------------------------------------------

# MACHINE SERVICE APIs (Port 4000)

## 1. Create Machine
POST /api/machines

Request JSON:
{
  "name": "Press 101",
  "location": "Plant 1 - Section A",
  "lastMaintenanceDate": "2025-12-01",
  "maintenanceIntervalDays": 30
}

Response:
{
  "_id": "machineId",
  "name": "Press 101",
  "status": "Operational"
}

------------------------------------------------

## 2. Get All Machines
GET /api/machines

------------------------------------------------

## 3. Get Machine Status
GET /api/machines/:id/status

Response:
{
  "name": "Press 101",
  "status": "Operational",
  "nextMaintenanceDate": "2025-12-31"
}

------------------------------------------------

## 4. Update Maintenance
PUT /api/machines/:id/maintenance

Response:
{
  "message": "Maintenance Updated Successfully"
}

================================================

# TASK SERVICE APIs (Port 5000)

## 1. Schedule New Task
POST /api/tasks

Request JSON:
{
  "machineId": "machineObjectId",
  "taskDescription": "Replace hydraulic oil",
  "scheduledDate": "2026-01-05"
}

Response:
{
  "_id": "taskId",
  "status": "Scheduled"
}

------------------------------------------------

## 2. Get Upcoming Tasks (Next 7 Days)
GET /api/tasks/upcoming

------------------------------------------------

## 3. Complete Task
PUT /api/tasks/:id/complete

Response:
{
  "_id": "taskId",
  "status": "Completed",
  "completedOn": "2026-01-05"
}

================================================

# Features

- Schedule maintenance tasks
- Automatic machine status update
- Upcoming task query
- Inter-service communication using REST
- Scalable microservice architecture
