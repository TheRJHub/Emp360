# 🍃 Emp360 — Backend REST API

High-performance, stateless REST API server for the **Emp360 Employee & Workforce Management System**, developed with Spring Boot 3, Spring Data JPA, and JJWT.

---

## 🚀 Quick Start

### 1. Prerequisites
* **Java**: OpenJDK 17 or higher (`java -version`)
* **Maven**: Handled automatically via the included Maven Wrapper (`mvnw` / `mvnw.cmd`)

### 2. Run the Application

#### On Windows (PowerShell / CMD):
```powershell
.\mvnw.cmd spring-boot:run
```

#### On Linux / macOS:
```bash
chmod +x ./mvnw
./mvnw spring-boot:run
```

* **Server Port**: `http://localhost:2027`
* **Health Check**: `http://localhost:2027/auth/checkapi/`
* **H2 Database Console**: `http://localhost:2027/h2-console`
  * **JDBC URL**: `jdbc:h2:mem:empdb`
  * **User Name**: `sa`
  * **Password**: *(leave blank)*

---

## 🛠️ Tech Stack & Key Libraries

* **Framework**: Spring Boot 3.3.3
* **Java Version**: 17
* **Data Layer**: Spring Data JPA & Hibernate 6.5.2
* **Database**:
  * **H2 In-Memory Database** (default, zero configuration required)
  * **MySQL 8.x** compatible via parameterized environment variables
* **Security & Auth**: Java JWT (`io.jsonwebtoken:jjwt-api:0.11.5`)
* **Utility**: Project Lombok, Spring Boot DevTools

---

## 📁 Source Code Organization

```
src/main/java/com/emp/
├── EmployeeManagementSystemApplication.java  # Main Spring Boot entry point
├── config/
│   ├── CorsConfig.java           # Cross-Origin Resource Sharing (CORS) setup
│   └── DataInitializer.java      # Pre-seeds initial demo accounts & records on startup
├── controller/
│   ├── AuthController.java       # Login & JWT token issuance (/auth/checkapi)
│   ├── AdminController.java      # Employee & manager management (/admin)
│   ├── ManagerController.java    # Duty assignment & leave reviews (/manager)
│   └── EmployeeController.java   # Profile, duties & leave submission (/employee)
├── dto/
│   └── LoginRequest.java         # Request payload for credentials
├── model/
│   ├── Admin.java, Manager.java, Employee.java  # Core user entities
│   ├── Duty.java                 # Assigned tasks & duties
│   └── Leave.java                # Leave / PTO applications
├── repositories/
│   └── *Repository.java          # Spring Data JPA interfaces
├── security/
│   └── JWTUtilizer.java          # Token generation, claims & validation logic
└── services/
    └── *Service.java             # Business logic layer
```

---

## ⚙️ Configuration (`src/main/resources/application.properties`)

```properties
server.port=2027

# H2 In-Memory (Active by default)
spring.datasource.url=jdbc:h2:mem:empdb;DB_CLOSE_DELAY=-1;DB_CLOSE_ON_EXIT=FALSE
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=
spring.jpa.hibernate.ddl-auto=update

# Optional: Override with external MySQL via Environment Variables
# DB_URL=jdbc:mysql://localhost:3306/employee_management
# DB_USERNAME=root
# DB_PASSWORD=yourpassword
```

---

## 🔑 Pre-Seeded Test Credentials

On application boot, `DataInitializer.java` automatically seeds the following initial accounts:

| Role | Username | Password | Purpose |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | System administrator |
| **Manager** | `manager1` | `manager123` | Engineering Manager (`Marcus Vance`) |
| **Manager** | `manager2` | `manager123` | HR Manager (`Elena Rostova`) |
| **Employee** | `john_doe` | `john123` | Senior Fullstack Developer |
| **Employee** | `sarah_connor` | `sarah123` | Lead Cloud Architect |

---

## 🧪 Build & Test

```bash
# Run unit tests & compile
.\mvnw.cmd test

# Package to JAR
.\mvnw.cmd clean package -DskipTests
```
The executable JAR is generated in `target/EmployeeManagementSystem-0.0.1-SNAPSHOT.jar`.
