# Mobile Device Access Guide

Access your EC2 console and manage VMs from your phone or tablet on the same WiFi network.

## Quick Setup (5 minutes)

### Step 1: Get Your Computer's IP Address

**Windows (Command Prompt):**
```
ipconfig
```
Find the IPv4 Address (e.g., `192.168.1.100`)

**macOS/Linux (Terminal):**
```bash
ifconfig
# or
hostname -I
```

### Step 2: Ensure Mobile Device is on Same WiFi

Check your phone's WiFi settings - connect to the same network as your computer.

### Step 3: Start the Application

On your computer:
```bash
npm start
```

Wait for both the backend and frontend to start.

### Step 4: Open Browser on Mobile

On your mobile device, open a web browser and navigate to:

```
http://<YOUR_COMPUTER_IP>:5173
```

**Example:** If your computer's IP is `192.168.1.100`, go to:
```
http://192.168.1.100:5173
```

## Common Issues

### "Connection refused" / "Cannot reach the server"
- ❌ Mobile device is on different WiFi network
- ❌ Wrong IP address
- ❌ Firewall blocking ports 5000 or 5173
- ✅ **Fix:** Verify IP with `ipconfig`, connect to same WiFi, check firewall

### Backend Error: "Cannot connect"
- Make sure backend started successfully
- Check that ports 5000 and 5173 are not in use
- Try `npm start` again

### Need to Restart?
```bash
npm start
```
Then navigate to `http://<IP>:5173` again on your mobile device.

## Security Notes

⚠️ **Lab Environment Only** — This setup has no authentication
- Only use on **trusted local networks**
- SSH keys are stored in plain text in the backend/instances/ directory
- Not suitable for production or untrusted networks

## Tips

1. **Bookmark the URL** — Save `http://<YOUR_IP>:5173` in your mobile browser
2. **Full-screen Mode** — Use your phone's full-screen mode for better UX
3. **SSH Client Apps** — Use Termius (Android/iOS) or JuiceSSH (Android) for SSH access
4. **IP Changes** — If your computer's IP changes (DHCP), update the URL
5. **Port Forwarding** — For internet access (advanced), set up port forwarding on your router

## Frequently Asked Questions

**Q: Can I access from outside my WiFi network?**  
A: Not without additional setup. You would need to:
- Port forward on your router (expose ports 5000/5173 to internet)
- Use a VPN or ngrok tunnel
- Set up proper authentication first (important for security!)

**Q: What if I restart my computer?**  
A: Your instances and SSH keys persist in the `backend/instances.json` and instance directories. Run `npm start` again and the dashboard will show all your previous instances.

**Q: Can I SSH directly to the instance IP?**  
A: Yes! Get the instance IP from the dashboard → Networking tab, download the key, then:
```bash
ssh -i <key>.pem vagrant@<instance-ip>
```

**Q: My phone lost WiFi connection. Will my instances be lost?**  
A: No. The instances keep running on your computer. Just reconnect your phone to WiFi and refresh the browser at `http://<IP>:5173`.

## Network Troubleshooting

### Check connectivity between devices
**From mobile browser console (F12):**
```javascript
fetch('http://<YOUR_IP>:5000/api/health')
  .then(r => r.json())
  .then(d => console.log(d))
```

Should return: `{ status: 'ok', timestamp: '...' }`

### Verify both servers are running
Check the terminal where you ran `npm start`. You should see:
```
✅ Mini-EC2 backend server listening on http://0.0.0.0:5000
✅ Frontend UI on http://localhost:5173
```

### Check firewall (Windows)
1. Open **Windows Defender Firewall**
2. Click **"Allow an app through firewall"**
3. Find Node.js and ensure both "Private" and "Public" are checked
4. Add ports 5000 and 5173 if needed

### Check firewall (macOS)
1. System Preferences → Security & Privacy → Firewall Options
2. Allow incoming connections on ports 5000 and 5173

## Advanced: Host Frontend on All Interfaces

By default, the Vite frontend only listens on `localhost`. To serve it on all network interfaces (recommended for mobile):

Edit `frontend/vite.config.js`:
```javascript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',  // ← Add this line
    port: 5173,
  }
})
```

Then restart with `npm start`.

---

**Enjoy managing your cloud infrastructure from anywhere on your network!** 🌐
