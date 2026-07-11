import { useEffect, useRef, useState } from 'react';
import { Terminal } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import { io } from 'socket.io-client';

export default function SSHTerminal({ instance, onClose }) {
  const terminalRef = useRef(null);
  const terminalInstanceRef = useRef(null);
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    if (!instance || !terminalRef.current) return;

    const terminal = new Terminal({
      cursorBlink: true,
      convertEol: true,
      fontSize: 14,
      fontFamily: 'monospace',
      theme: { background: '#0f172a', foreground: '#f8fafc' },
    });

    const fitAddon = new FitAddon();
    terminal.loadAddon(fitAddon);
    terminal.open(terminalRef.current);
    fitAddon.fit();

    const token = localStorage.getItem('ec2_token');
    const socket = io(`http://${window.location.hostname}:5000`, { 
      transports: ['websocket'],
      auth: { token }
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      setConnected(true);
      terminal.write('\r\nConnected to instance shell...\r\n');
      socket.emit('join-instance', instance.instanceId || instance.id);
    });

    socket.on('disconnect', () => {
      setConnected(false);
      terminal.write('\r\nDisconnected from shell.\r\n');
    });

    socket.on('ssh-data', (data) => {
      terminal.write(data);
    });

    terminal.onData((data) => {
      socket.emit('ssh-input', data);
    });

    terminalInstanceRef.current = terminal;

    const handleResize = () => {
      fitAddon.fit();
      if (socketRef.current) {
        socketRef.current.emit('ssh-resize', { cols: terminal.cols, rows: terminal.rows });
      }
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      socket.disconnect();
      terminal.dispose();
    };
  }, [instance]);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="w-full max-w-5xl h-[80vh] bg-slate-900 rounded-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700">
          <div>
            <h3 className="text-lg font-semibold text-white">Instance Console</h3>
            <p className="text-sm text-slate-400">{instance?.name || 'Instance'} • {connected ? 'Connected' : 'Connecting...'}</p>
          </div>
          <button onClick={onClose} className="px-3 py-1 text-sm text-slate-200 hover:bg-slate-800 rounded">Close</button>
        </div>
        <div ref={terminalRef} className="h-[calc(100%-56px)] p-2" />
      </div>
    </div>
  );
}
