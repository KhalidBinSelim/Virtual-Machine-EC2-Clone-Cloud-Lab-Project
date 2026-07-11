# EC2 Clone Project Summary

## How to Start Using It

### Quick Start (Local Only)
```bash
npm start
```
Then open: `http://localhost:5173`

### Access from Phone on Same WiFi
1. Find your computer's IP: `ipconfig` (Windows) or `ifconfig` (Mac/Linux)
2. On phone: `http://<YOUR_COMPUTER_IP>:5173`
   - Example: `http://192.168.1.100:5173`

See [MOBILE_SETUP.md](MOBILE_SETUP.md) for detailed instructions.

---

## Key Features

| Feature | Status | Notes |
|---------|--------|-------|
| Launch Instances | ✅ | Fully working with all 4 OS options |
| Auto-generate SSH Keys | ✅ | RSA-2048, downloadable .pem files |
| Bridged Network | ✅ | VMs get local IPs, accessible from network |
| Stop/Start/Terminate | ✅ | Full lifecycle management |
| Async Provisioning | ✅ | Non-blocking vagrant up |
| Dashboard Display | ✅ | Real-time instance list with auto-refresh |
| Mobile Responsive | ✅ | Works on phones and tablets |
| SSH Connection | ✅ | Full copy-to-clipboard SSH command |
| Data Persistence | ✅ | Instances saved to instances.json |

---

## Mobile Device Support

**Supported Devices:**
- iPhone/iPad with Safari
- Android with Chrome/Firefox  
- Any device on the same WiFi network

**Features on Mobile:**
- View all running instances
- Launch new instances
- Download SSH keys
- Stop/Start instances
- View instance details and IP addresses
- SSH commands available for copying

---

## Testing Instructions

### Test 1: Launch an Instance
1. Navigate to dashboard
2. Click "Launch instances"
3. Fill in name: `test-instance`
4. Select OS: Ubuntu 22.04
5. Select type: micro.small
6. Click "Launch instance"
7. **Expected:** Instance appears in dashboard as "Pending"
8. **Wait:** 2-5 minutes for provisioning
9. **Expected:** State changes to "Running" with green dot and IP address

### Test 2: Download SSH Key
1. Select running instance
2. Click "Actions" → "Download key pair"
3. **Expected:** `.pem` file downloads
4. **Verify:** File contains "-----BEGIN RSA PRIVATE KEY-----"

### Test 3: Stop Instance
1. Select running instance
2. Click "Instance state" → "Stop instance"
3. **Expected:** State changes to "Stopping" (orange)
4. **Wait:** A few seconds
5. **Expected:** State changes to "Stopped" (red)

### Test 4: Start Instance
1. Select stopped instance
2. Click "Instance state" → "Start instance"
3. **Expected:** State changes to "Pending" (yellow, pulsing)
4. **Wait:** 1-2 minutes
5. **Expected:** State changes to "Running" with IP address

### Test 5: Mobile Access
1. Find computer's IP address using `ipconfig`
2. Connect phone to same WiFi network
3. On phone browser, navigate to: `http://<COMPUTER_IP>:5173`
4. **Expected:** EC2 dashboard loads on phone
5. **Expected:** Can view instances, download keys, perform actions

### Test 6: Terminate Instance
1. Select any instance
2. Click "Instance state" → "Terminate instance"
3. Confirm deletion
4. **Expected:** Instance state changes to "Shutting down" (gray, pulsing)
5. **Expected:** After a few seconds, instance disappears from list

---

## Known Limitations & Notes

1. **Lab Environment Only** — No authentication layer
2. **Single Machine** — Runs all VMs on your computer only
3. **First Launch Slower** — Vagrant downloads ~1-2 GB box image first time
4. **SSH Keys Unencrypted** — Stored in plain text for lab use
5. **Local Network Only** — Default setup works only on same WiFi (unless port-forwarded)

---

## Troubleshooting Quick Guide

| Problem | Solution |
|---------|----------|
| "Vagrant not found" | Install Vagrant: https://www.vagrantup.com/downloads.html |
| Instance stuck in Pending | Wait longer (normal for first launch) or check backend terminal for errors |
| Cannot access from phone | Ensure phone is on same WiFi, use correct IP address |
| No IP address assigned | Check VirtualBox bridge networking, try wired ethernet |
| SSH connection refused | Verify correct IP, check that instance is Running, wait for provisioning to complete |

See [README.md](README.md) for detailed troubleshooting section.

---

## File Structure

```
Project/
├── backend/
│   ├── server.js                  # ✅ Main backend entry point
│   ├── instances.json             # ✅ Persistent instance store
│   ├── routes/
│   │   └── instanceRoutes.js      # ✅ All API endpoints
│   └── utils/
│       ├── instanceStore.js       # ✅ JSON storage layer
│       ├── shellManager.js        # ✅ Vagrant commands
│       └── vagrantfileTemplate.js # ✅ Vagrantfile generator
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Ec2Dashboard.jsx           # ✅ Main dashboard
│   │   │   ├── LaunchWizard.jsx           # ✅ Launch form
│   │   │   ├── InstanceDetail.jsx         # ✅ Details panel
│   │   │   └── common/
│   │   │       ├── StatusBadge.jsx        # ✅ Status display
│   │   │       ├── AwsButton.jsx          # ✅ Styled buttons
│   │   │       └── FlashMessage.jsx       # ✅ Alerts
│   │   ├── services/
│   │   │   └── api.js                     # ✅ API client with data mapping
│   │   └── context/
│   │       └── FlashMessageContext.jsx    # ✅ Global alerts
│   └── vite.config.js             # Frontend configuration
├── README.md                       # ✅ Complete documentation
├── MOBILE_SETUP.md               # ✅ Mobile access guide
└── package.json                  # Root package (npm run commands)
```

---

## Support

If you encounter any issues:

1. Check [README.md](README.md) Troubleshooting section
2. Review backend terminal output for error messages
3. Check browser console (F12) for frontend errors
4. Verify all prerequisites are installed correctly
5. Ensure firewall isn't blocking ports 5000 and 5173

