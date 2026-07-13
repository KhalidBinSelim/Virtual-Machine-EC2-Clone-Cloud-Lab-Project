# Mini-EC2 Cloud Provisioning Platform

## Overview

Mini-EC2 Cloud Provisioning Platform is a full-stack cloud computing project that simulates the core functionality of Amazon EC2 in a local environment. The platform enables users to provision, manage, and access virtual machines through a modern web interface while demonstrating fundamental cloud computing concepts such as virtualization, instance lifecycle management, authentication, SSH connectivity, and resource allocation.

Built with React, Node.js, VirtualBox, and Vagrant, the system provisions real virtual machines on the host machine and provides a complete cloud-like management experience through a browser. It also supports multi-user environments where each user manages their own isolated virtual instances securely.

This project was developed as part of a Cloud Computing laboratory project to demonstrate the implementation of Infrastructure as a Service (IaaS) concepts using open-source technologies.

---

## Demonstration

Project demonstration video:

https://youtu.be/6GZh7w6CvGA

The demonstration covers:

- User registration and authentication
- Launching new virtual machine instances
- Configuring CPU and memory allocation
- Managing instance lifecycle
- Accessing virtual machines through the integrated web terminal
- Multi-user instance isolation
- Complete end-to-end workflow

---

## Features

- Real virtual machine provisioning using Vagrant and VirtualBox
- Web-based cloud dashboard inspired by Amazon EC2
- Secure JWT-based user authentication
- Multi-user instance isolation
- Dynamic CPU and RAM allocation during instance creation
- Automated RSA SSH key generation for every instance
- Browser-based SSH terminal using xterm.js
- Real-time communication via WebSockets
- Start, stop, restart, and terminate virtual machine instances
- Downloadable private SSH keys
- Persistent storage of users and instance metadata
- Responsive and intuitive user interface

---

## System Architecture

```
                +----------------------+
                |    React Frontend    |
                +----------+-----------+
                           |
                     REST API / WebSocket
                           |
                +----------v-----------+
                |  Node.js + Express   |
                |      Backend         |
                +----------+-----------+
                           |
          +----------------+----------------+
          |                                 |
     Vagrant CLI                       Socket.IO
          |                                 |
     VirtualBox VM                  SSH2 Connection
          |                                 |
          +----------------+----------------+
                           |
                  Ubuntu Virtual Machine
```

---

## Technology Stack

### Frontend

- React (Vite)
- Tailwind CSS
- React Router
- Axios
- xterm.js
- socket.io-client

### Backend

- Node.js
- Express.js
- Socket.IO
- ssh2
- bcryptjs
- jsonwebtoken

### Virtualization

- VirtualBox
- Vagrant

### Storage

- JSON-based data persistence

---

## Core Functionalities

### Virtual Machine Provisioning

The platform dynamically creates virtual machines using Vagrant. Each instance is configured according to user-selected specifications including:

- Operating System
- CPU cores
- Memory allocation

Each VM is provisioned independently, allowing multiple users to launch isolated environments simultaneously.

### Instance Lifecycle Management

Users can manage the complete lifecycle of their virtual machines directly from the dashboard.

Supported operations include:

- Launch
- Start
- Stop
- Restart
- Terminate

### Secure Authentication

Authentication is implemented using JWT tokens and encrypted passwords using bcrypt. Every user has isolated access to only their own virtual machines.

### Browser-Based SSH Terminal

Instead of requiring external SSH clients, users can directly connect to their running virtual machines from the browser.

The terminal is powered by:

- xterm.js
- Socket.IO
- ssh2

This provides a real-time interactive Linux terminal experience.

### Automatic SSH Key Management

For every newly created virtual machine, the platform automatically:

- Generates a unique RSA key pair
- Injects the public key into the virtual machine
- Stores the private key securely
- Allows users to download the private key when needed

---

## Project Structure

```
Mini-EC2-Cloud-Provisioning-Platform/
│
├── backend/
│   ├── instances/
│   ├── middleware/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── README.md
```

---

## Prerequisites

Before running the project, ensure the following software is installed:

- Linux (Ubuntu/Debian recommended)
- Node.js 16 or later
- npm
- VirtualBox
- Vagrant

---

## Installation

### Clone the Repository

```bash
git clone https://github.com/KhalidBinSelim/Virtual-Machine-EC2-Clone-Cloud-Lab-Project.git

cd Virtual-Machine-EC2-Clone-Cloud-Lab-Project
```

### Install Backend Dependencies

```bash
cd backend
npm install
```

### Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

---

## Running the Project

### Start the Backend

```bash
cd backend
npm start
```

Backend server:

```
http://0.0.0.0:5000
```

---

### Start the Frontend

```bash
cd frontend
npm run dev
```

Frontend server:

```
http://localhost:5173
```

The frontend is configured to be accessible from other devices on the same local network.

---

## Using the Platform

1. Create a new user account.
2. Log in using your credentials.
3. Launch a new virtual machine.
4. Select the desired operating system.
5. Configure CPU cores and RAM.
6. Wait for provisioning to complete.
7. Access the virtual machine using the integrated terminal.
8. Manage the instance through the dashboard.
9. Download the generated SSH private key if external SSH access is required.

---

## Implementation Highlights

### Dynamic Vagrant Configuration

The backend dynamically generates Vagrantfiles based on user-selected configuration options and executes Vagrant commands using Node.js child processes.

### WebSocket-Based SSH Bridge

A Socket.IO server establishes a secure communication channel between the browser and the virtual machine. The backend authenticates the user, retrieves the corresponding SSH key, identifies the assigned SSH port, and creates an SSH session using the ssh2 library.

### User Isolation

Each authenticated user can access only their own virtual machine instances. Authentication and authorization are enforced across both REST APIs and WebSocket connections.

---

## Learning Outcomes

This project demonstrates practical implementation of several cloud computing concepts, including:

- Infrastructure as a Service (IaaS)
- Virtual machine provisioning
- Virtualization technologies
- Remote server management
- Secure authentication and authorization
- SSH communication
- WebSockets
- Full-stack web application development
- Cloud resource management
- Multi-user system design

---

## Future Improvements

Potential future enhancements include:

- Docker container support
- Multiple operating system templates
- Persistent virtual machine snapshots
- Instance monitoring dashboard
- Resource usage visualization
- Role-based access control
- Database integration using PostgreSQL or MongoDB
- Public cloud deployment
- Automated scaling policies
- REST API documentation with Swagger


---

## License

This project is licensed under the MIT License.
