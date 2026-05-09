# Notification System Design

---

# Stage 1 — REST API Design

## APIs

### Create Notification

POST /notifications

Request:

{
  "title": "Exam Alert",
  "message": "Internal exams start tomorrow"
}

Response:

{
  "success": true,
  "notificationId": 101
}

---

### Get Notifications

GET /notifications

Response:

[
  {
    "id": 101,
    "title": "Exam Alert",
    "message": "Internal exams start tomorrow"
  }
]

---

### Mark Notification As Read

PATCH /notifications/:id/read

---

Realtime updates can be implemented using WebSockets.

---

# Stage 2 — Database Design

Recommended Database:
MongoDB

Reason:
- Flexible schema
- Fast reads/writes
- Easy scaling

Schema:

Notification:
- id
- title
- message
- userId
- isRead
- createdAt

Indexes:
- userId
- createdAt

---

# Stage 3 — SQL Optimization

Problem Query:

SELECT * FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt DESC;

Optimization:
- Add composite index

(studentID, isRead, createdAt)

This improves filtering and sorting performance.

---

# Stage 4 — Handling High Database Load

Solutions:

1. Pagination
2. Redis caching
3. Lazy loading
4. Database indexing
5. WebSockets instead of frequent polling

---

# Stage 5 — Scaling Notification Delivery

Problem:
Sending notifications one-by-one is slow.

Solution:
Use message queues.

Recommended:
- RabbitMQ
- Kafka

Benefits:
- Asynchronous processing
- Retry mechanisms
- Better scalability
- Fault tolerance

Workers process notifications independently.