# Mini-EC2 Cloud Provisioning Platform

## Overview

The Mini-EC2 Cloud Provisioning Platform is a full-stack, AWS-like cloud provisioning system built to simulate an Amazon EC2 environment locally. It provides a web-based dashboard allowing users to launch, manage, and connect to virtual machines (VMs) running on the host system.

Leveraging Node.js, React, VirtualBox, and Vagrant, this platform offers a seamless experience for provisioning real VMs with dynamic resource allocation, SSH key generation, and an integrated in-browser terminal via WebSockets. It also supports multi-user isolation and authentication, enabling multiple users on a local area network to provision and manage their own isolated instances.

## Features

- **Real VM Provisioning:** Dynamically provisions real virtual machines using Vagrant and VirtualBox.
- **In-Browser SSH Terminal:** Connect directly to running instances from the web dashboard using a fully integrated `xterm.js` terminal over WebSockets (`socket.io` and `ssh2`).
- **Multi-User Isolation:** JWT-based authentication system ensures users can only view and manage their own instances.
- **Instance Lifecycle Management:** Start, stop, and terminate instances directly from the UI.
- **Dynamic Resource Allocation:** Customize CPU cores and RAM during instance launch.
- **Automated SSH Key Generation:** Automatically generates unique RSA key pairs for each instance, injecting public keys into the VM and providing private keys for download.
- **AWS-Style UI:** A clean, responsive dashboard designed to mimic the AWS EC2 management console.

## Architecture

- **Frontend:** React (Vite), Tailwind CSS, React Router, `xterm.js`, `socket.io-client`.
- **Backend:** Node.js, Express, Socket.IO, `ssh2`, `child_process` (for Vagrant integration).
- **Virtualization:** VirtualBox and Vagrant.
- **Database:** JSON file-based persistence for users and instance metadata.

## Prerequisites

Before running the platform, ensure the host machine has the following installed:

- **Linux OS** (Tested on Ubuntu/Debian)
- **Node.js** (v16+ recommended)
- **Vagrant**
- **VirtualBox**

## Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd mini-ec2
   ```

2. **Install Backend Dependencies:**

   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies:**

   ```bash
   cd ../frontend
   npm install
   ```

## Usage

### Starting the Backend Server

The backend server manages the API, WebSocket connections, and interacts with Vagrant.

```bash
cd backend
npm start
```

The backend server runs on `http://0.0.0.0:5000`.

### Starting the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend server typically runs on `http://localhost:5173`. It is configured to be accessible over the local network.

### Accessing the Platform

Navigate to `http://localhost:5173` in your web browser. To allow others on your local network to access the platform, provide them with your host machine's IP address (e.g., `http://<your-ip>:5173`).

### Creating an Account

Upon first visit, navigate to the "Create account" page to register. Subsequent logins will authenticate the user and isolate their instances.

## Project Structure

- `backend/`
  - `instances/`: Directory where Vagrant environments and SSH keys are dynamically generated.
  - `middleware/`: Express middleware, including JWT authentication.
  - `routes/`: API endpoints for authentication and instance management.
  - `utils/`: Core logic for interacting with Vagrant, SSH generation, and data storage.
  - `server.js`: Main Express and Socket.IO entry point.
- `frontend/`
  - `src/components/`: Reusable React components (Dashboard, Terminal, UI elements).
  - `src/context/`: React context providers for Authentication and Flash Messages.
  - `src/services/`: API client configurations using Axios.

## Implementation Details

- **Vagrant Integration:** The `shellManager.js` utilizes `child_process.spawn` and `child_process.exec` to execute Vagrant commands asynchronously. It dynamically generates `Vagrantfile` configurations based on user input for OS, CPU, and RAM.
- **SSH Bridge:** The `server.js` establishes a WebSocket server. When a client requests a terminal connection, the backend authenticates the token, retrieves the instance's private key, detects the dynamically assigned SSH port, and establishes an SSH connection using the `ssh2` library. I/O streams are then piped between the SSH shell and the WebSocket.
- **Authentication:** `bcryptjs` is used for password hashing, and `jsonwebtoken` secures API routes. The `AuthContext` on the frontend maintains the user's session.

## License

This project is open-source and available under the MIT License.
