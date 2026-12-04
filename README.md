# 🌐 Emp360: Workforce Management System

**A full-stack workforce management app with Admin, Manager and Employee roles, JWT login, duty assignment and leave approvals. Built with Spring Boot 3 and React 18.**

[![Backend CI](https://github.com/TheRJHub/Emp360/actions/workflows/ci.yml/badge.svg?branch=backend)](https://github.com/TheRJHub/Emp360/actions/workflows/ci.yml)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.3.3-brightgreen.svg?logo=springboot)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18.3.1-61dafb.svg?logo=react)](https://react.dev/)
[![Java](https://img.shields.io/badge/Java-17-ED8B00.svg?logo=openjdk)](https://adoptium.net/)
[![JWT](https://img.shields.io/badge/Auth-JWT-black.svg?logo=jsonwebtokens)](https://jwt.io/)

<!-- Uncomment once docs/demo.gif exists:
![Emp360 demo](docs/demo.gif)
Record: log in as admin → approve an employee → assign a duty → log in as employee → apply for leave → manager approves. Save as docs/demo.gif -->

## ✨ Features

- 🔐 **JWT login** for three roles: `ADMIN`, `MANAGER`, `EMPLOYEE`
- 👑 **Admin**: approve or reject new employees, add or remove managers, assign duties, see headcounts and every leave request
- 👔 **Manager**: see assigned duties, approve or reject team leave requests, apply for own leave
- 💼 **Employee**: self-register (with photo upload), view profile and duties, apply for leave and track its status
- 📊 **Dashboard** with live counts, plus toast notifications
- ⚡ **Zero-setup run**: H2 in-memory DB with seeded demo accounts; MySQL via environment variables

**Stack:** Java 17 · Spring Boot 3.3 · Spring Data JPA · JJWT · H2 / MySQL · React 18 · Vite · Lucide icons

**Try it:** run the [backend](#step-1-run-backend-backend-branch) and the [frontend](#step-2-run-frontend-frontend-branch), then log in as `admin` / `admin123` ([all demo accounts](#-pre-seeded-accounts-for-testing)).

---

# 📖 Details

## 🌿 Branch Architecture

To maintain a clean separation of concerns, this repository is organized into dedicated branches:

| Branch | Description | Contents |
| :--- | :--- | :--- |
| **`main`** | System documentation & architecture guide | Comprehensive project overview, API reference, and setup manual. |
| **`frontend`** | React 18 Single-Page Application (SPA) | UI components, design system, Vite build configuration, and API clients. |
| **`backend`** | Spring Boot 3.3.3 REST API | Controllers, services, JPA repositories, security filter, and database configs. |

---

## 🏗️ System Architecture & How It Works

```mermaid
graph TD
    A[React 18 + Vite Client<br/>Port 5173] -->|HTTP / REST API with Bearer JWT| B[Spring Boot 3 Server<br/>Port 2027]
    B --> C[AuthController / Security]
    B --> D[AdminController]
    B --> E[ManagerController]
    B --> F[EmployeeController]
    C --> G[JWTUtilizer<br/>Token Issuance & Validation]
    D & E & F --> H[Service Layer]
    H --> I[Spring Data JPA Repositories]
    I --> J[(Database<br/>H2 In-Memory / MySQL)]
```

### 1. Authentication & Security Workflow
- **Stateless JWT Tokens**: Users authenticate via `/auth/checkapi/checklogin`. The server verifies credentials against Admin, Manager, and Employee registries and issues a signed JSON Web Token containing the user's username, expiration, and authorized role (`ADMIN`, `MANAGER`, or `EMPLOYEE`).
- **Authorization Guard**: Controllers inspect incoming `Authorization: Bearer <token>` headers using `JWTUtilizer` to restrict privileged actions (such as manager creation, personnel deletion, or account status approvals).

### 2. Role-Based Operations
- **Administrator**:
  - Full visibility across all employees and managers.
  - Approve (`Accepted`) or reject (`Rejected`) pending employee onboarding applications.
  - Assign duties to managers or employees.
  - Terminate employee or manager records.
- **Manager**:
  - Supervise departmental personnel.
  - Dispatch assigned duties and work items to team members.
  - Review, approve, or reject employee leave/PTO applications.
- **Employee**:
  - View individual professional profile and assigned duties.
  - Submit leave and time-off applications with custom date ranges and reasons.
  - Track leave status in real time (`Pending`, `Approved`, `Rejected`).

### 3. Bidirectional JPA Relationship Management
To prevent infinite JSON serialization loops when serializing entities with `@OneToMany` and `@ManyToOne` relationships (`Employee` ↔ `Leave`, `Employee` ↔ `Duty`, `Manager` ↔ `Employee`), the data models utilize `@JsonIgnoreProperties` and exclude relational collections from Lombok `@ToString`. This ensures high-speed, circular-reference-free serialization.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18.3.1
- **Build Tool**: Vite 5.4.2
- **Icons**: Lucide React
- **Styling**: Modern Glassmorphism Vanilla CSS with dark theme tokens
- **Animations**: Canvas Confetti & CSS3 Transitions

### Backend
- **Framework**: Spring Boot 3.3.3
- **Language**: Java 17 (Eclipse Adoptium OpenJDK 17)
- **Data Access**: Spring Data JPA (Hibernate 6.5.2)
- **Security**: JJWT (Java JWT) 0.11.5
- **Tooling**: Project Lombok, Spring Boot DevTools
- **Build Tool**: Apache Maven 3.9.16 with Maven Wrapper (`mvnw`)

### Database
- **Default (Zero Setup)**: H2 In-Memory Database (`jdbc:h2:mem:empdb`) with web console at `/h2-console`.
- **Production Option**: MySQL 8.x support configured via parameterized environment variables (`DB_URL`, `DB_USERNAME`, `DB_PASSWORD`).

---

## 📡 Complete REST API Reference

### 🔐 Authentication (`/auth/checkapi`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health check endpoint | No |
| `POST` | `/checklogin` | Authenticate user & generate JWT token | No |

### 👑 Administrator (`/admin`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/viewallemployees` | Retrieve all registered employees | `ADMIN` |
| `GET` | `/viewallmanagers` | Retrieve all registered managers | `ADMIN` |
| `POST` | `/addmanager` | Register a new manager | `ADMIN` |
| `PUT` | `/updateempaccstatus` | Update onboarding status (`Accepted` / `Rejected`) | `ADMIN` |
| `DELETE` | `/deleteemployee?eid={id}` | Delete an employee record | `ADMIN` |
| `DELETE` | `/deletemanager?mid={id}` | Delete a manager record | `ADMIN` |
| `PUT` | `/assingeddutytomanager` | Assign a duty to a manager | `ADMIN` |
| `PUT` | `/assingeddutytoemployee` | Assign a duty to an employee | `ADMIN` |
| `GET` | `/viewallleaveapplication` | Retrieve all leave requests across company | `ADMIN` |
| `GET` | `/employeecount` | Total employee headcount | `ADMIN` |
| `GET` | `/managercount` | Total manager headcount | `ADMIN` |

### 👔 Manager (`/manager`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `GET` | `/viewassignedduties` | Retrieve duties assigned to manager | `MANAGER` / `ADMIN` |
| `PUT` | `/updateleavestatus` | Approve or reject a leave request | `MANAGER` / `ADMIN` |
| `POST` | `/applyleave` | Submit leave request for manager | `MANAGER` / `ADMIN` |
| `GET` | `/viewownleaves` | View leave requests submitted by manager | `MANAGER` / `ADMIN` |

### 💼 Employee (`/employee`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :--- |
| `POST` | `/register` | JSON self-registration for new employees | No |
| `POST` | `/addemployee` | Multipart form registration with photo upload | No |
| `GET` | `/viewprofile?empid={id}` | Retrieve profile details of an employee | Yes |
| `GET` | `/viewduties?empid={id}` | Retrieve active duties assigned to employee | Yes |
| `POST` | `/applyleave?empid={id}` | Submit a new time-off application | Yes |
| `GET` | `/viewownleaves?empid={id}` | Retrieve leave history of employee | Yes |

---

## 🚀 Quick Start Guide

### Prerequisites
- **Java**: JDK 17 or higher (`java -version`)
- **Node.js**: Node 18+ and npm (`node -v`, `npm -v`)

---

### Step 1: Run Backend (`backend` branch)

```bash
# Clone the backend branch
git clone -b backend https://github.com/TheRJHub/Emp360.git backend
cd backend

# Run with Maven Wrapper (zero database installation required - uses H2)
# On Windows:
.\mvnw.cmd spring-boot:run

# On Linux/macOS:
./mvnw spring-boot:run
```

* Backend server starts at: **`http://localhost:2027`**
* H2 Database Console: **`http://localhost:2027/h2-console`** (JDBC URL: `jdbc:h2:mem:empdb`, User: `sa`, Password: *blank*)

---

### Step 2: Run Frontend (`frontend` branch)

```bash
# Clone the frontend branch
git clone -b frontend https://github.com/TheRJHub/Emp360.git frontend
cd frontend

# Install dependencies
npm install

# Start Vite development server
npm run dev
```

* Frontend application runs at: **`http://localhost:5173`**

---

## 🔑 Pre-Seeded Accounts for Testing

When the backend starts up, it automatically seeds sample data for instant exploration:

| Role | Username / Identifier | Password | Access Level |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` | Full enterprise control & approvals |
| **Manager** | `manager1` | `manager123` | Engineering team oversight & leave reviews |
| **Manager** | `manager2` | `manager123` | HR team management |
| **Employee** | `john_doe` | `john123` | Senior Fullstack Developer workspace |
| **Employee** | `sarah_connor` | `sarah123` | Lead Cloud Architect workspace |

---

## 📂 Repository Branch Management

To switch between or clone specific branches:

```bash
# Clone only the Frontend
git clone -b frontend https://github.com/TheRJHub/Emp360.git

# Clone only the Backend
git clone -b backend https://github.com/TheRJHub/Emp360.git

# Clone only Main (Docs)
git clone -b main https://github.com/TheRJHub/Emp360.git
```

---

## 📄 License
This project is open source and available under the [MIT License](LICENSE).
