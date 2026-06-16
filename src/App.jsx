import React, { useState, useEffect } from 'react';

// ============================================================================
// 1. SYSTEM AUTHENTICATION MODULE (SECURE LOGIN ENCRYPTED GATEWAY)
// ============================================================================
function AdminLoginLock({ onAuthSuccess }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (username === 'HITECHBANDA' && password === 'Jitendra143@') {
      setError('');
      onAuthSuccess();
    } else {
      setError('INVALID OPERATOR ID OR ACCESS KEY - CONNECTION TERMINATED');
    }
  };

  return (
    <div style={{ background: '#070707', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', color: '#10b981', padding: '20px', boxSizing: 'border-box' }}>
      <form onSubmit={handleAuthSubmit} style={{ background: '#111111', padding: '40px 30px', borderRadius: '12px', border: '1px solid #222222', width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '10px' }}>
          <span style={{ fontSize: '28px' }}>🔒</span>
          <h2 style={{ margin: '10px 0 5px 0', color: '#fff', fontSize: '16px', letterSpacing: '2px' }}>SYSTEM AUTHENTICATION</h2>
          <span style={{ color: '#666', fontSize: '11px', letterSpacing: '2px' }}>ENCRYPTED GATEWAY</span>
        </div>

        {error && <div style={{ color: '#ef4444', fontSize: '12px', textAlign: 'center', background: 'rgba(239, 68, 68, 0.1)', padding: '8px', borderRadius: '4px', border: '1px solid #ef4444' }}>{error}</div>}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '11px', color: '#888' }}>OPERATOR ID</label>
          <input 
            type="text" 
            value={username} 
            onChange={(e) => setUsername(e.target.value)} 
            required 
            placeholder="Enter Admin ID" 
            style={{ background: '#000', border: '1px solid #333', borderRadius: '6px', padding: '12px', color: '#fff', outline: 'none', fontFamily: 'monospace' }} 
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '11px', color: '#888' }}>SECURITY ACCESS KEY</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            placeholder="Enter Password" 
            style={{ background: '#000', border: '1px solid #333', borderRadius: '6px', padding: '12px', color: '#fff', outline: 'none', fontFamily: 'monospace' }} 
          />
        </div>

        <button type="submit" style={{ background: '#10b981', color: '#000', fontWeight: 'bold', padding: '14px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontFamily: 'monospace', letterSpacing: '1px' }}>
          DECRYPT & ENTER
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// 2. MAIN MASTER HUB INTERFACE (HITECHBANDA QUANTUM TERMINAL CONTROL SYSTEM)
// ============================================================================
function MainMasterHub({ onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('DASHBOARD');
  const [broadcastOnline, setBroadcastOnline] = useState(false);
  const [smsForward, setSmsForward] = useState("");
  const [selectedDevice, setSelectedDevice] = useState("IPhone16 Pro MAX");
  const [width, setWidth] = useState(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = width < 768;

  const metrics = [
    { label: 'TOTAL DEVICES', count: 12, color: '#38b2f6' },
    { label: 'SMS INCOMING', count: 345, color: '#10b981' },
    { label: 'LIVE NODES', count: 4, color: '#f59e0b' },
    { label: 'NEW PAYLOADS', count: 1, color: '#ef4444' }
  ];

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    if (isMobile) setSidebarOpen(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: isMobile ? 'column' : 'row', height: '100vh', backgroundColor: '#111827', color: 'white', fontFamily: 'sans-serif', overflow: 'hidden' }}>
      
      {/* SIDEBAR NAVIGATION CONTROLLER */}
      {sidebarOpen && (
        <div style={{ width: isMobile ? '100%' : '280px', maxHeight: isMobile ? '45vh' : '100vh', backgroundColor: '#1f2937', padding: '20px', display: 'flex', flexDirection: 'column', borderRight: isMobile ? 'none' : '1px solid #374151', borderBottom: isMobile ? '1px solid #374151' : 'none', justifyContent: 'space-between', boxSizing: 'border-box', overflowY: 'auto' }}>
          <div>
            {/* Branding Hub */}
            <div style={{ paddingBottom: '15px', borderBottom: '1px solid #374151', marginBottom: '15px' }}>
              <h3 style={{ margin: 0, color: '#10b981', fontSize: '20px', fontWeight: 'bold' }}>HITECHBANDA PANEL</h3>
              <p style={{ fontSize: '11px', color: '#9ca3af', marginTop: '5px', lineHeight: '14px' }}>" MERA TELEGRAM ID BADAL GYA HAI CONTACT KARE "</p>
            </div>

            {/* NAVIGATION BUTTONS GRID */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button onClick={() => handleTabClick('DASHBOARD')} style={{ padding: '12px', textAlign: 'left', backgroundColor: activeTab === 'DASHBOARD' ? '#10b981' : 'transparent', color: activeTab === 'DASHBOARD' ? '#000' : 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>📊 DASHBOARD</button>
              <button onClick={() => handleTabClick('SMS_ENGINE')} style={{ padding: '12px', textAlign: 'left', backgroundColor: activeTab === 'SMS_ENGINE' ? '#10b981' : 'transparent', color: activeTab === 'SMS_ENGINE' ? '#000' : 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>💬 BULK SMS ENGINE</button>
              <button onClick={() => handleTabClick('USER_MGMT')} style={{ padding: '12px', textAlign: 'left', backgroundColor: activeTab === 'USER_MGMT' ? '#10b981' : 'transparent', color: activeTab === 'USER_MGMT' ? '#000' : 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>👥 USER CONFIG SETUP</button>
              <button onClick={() => handleTabClick('REMOTE_CTRL')} style={{ padding: '12px', textAlign: 'left', backgroundColor: activeTab === 'REMOTE_CTRL' ? '#10b981' : 'transparent', color: activeTab === 'REMOTE_CTRL' ? '#000' : 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>🎮 REMOTE CTRL</button>
              <button onClick={() => handleTabClick('SYSTEM_LOGS')} style={{ padding: '12px', textAlign: 'left', backgroundColor: activeTab === 'SYSTEM_LOGS' ? '#10b981' : 'transparent', color: activeTab === 'SYSTEM_LOGS' ? '#000' : 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>📋 SYSTEM LOGS</button>
            </div>
          </div>

          {/* Interactive Core Control Parameters */}
          <div style={{ marginTop: '20px', borderTop: '1px solid #374151', paddingTop: '15px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <label style={{ fontSize: '11px', color: '#9ca3af' }}>SMS FORWARD CONFIG PATH</label>
            <input type="text" value={smsForward} onChange={(e) => setSmsForward(e.target.value)} placeholder="Forward Target Node ID..." style={{ width: '100%', padding: '8px', backgroundColor: '#374151', color: 'white', border: '1px solid #4b5563', borderRadius: '6px', fontSize: '12px', boxSizing: 'border-box', outline: 'none' }} />
            
            <button onClick={() => setBroadcastOnline(!broadcastOnline)} style={{ width: '100%', padding: '10px', backgroundColor: broadcastOnline ? '#ef4444' : '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', transition: 'all 0.3s ease' }}>
              {broadcastOnline ? '🛑 FORCE OFFLINE' : '📢 BROADCAST FORCE ONLINE'}
            </button>
            
            <button onClick={onLogout} style={{ background: 'transparent', border: '1px solid #ef4444', color: '#ef4444', padding: '8px', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', marginTop: '5px' }}>DISCONNECT MASTER</button>
          </div>
        </div>
      )}

      {/* Main Content Workspace Field */}
      <div style={{ flex: 1, padding: '25px', overflowY: 'auto', backgroundColor: '#070707', fontFamily: 'monospace', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Upper Toggle Viewport Header Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #10b981', paddingBottom: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ padding: '8px 16px', backgroundColor: '#374151', border: 'none', borderRadius: '6px', color: 'white', cursor: 'pointer', fontWeight: 'bold' }}>
              {sidebarOpen ? '◀️ CLOSE MENU' : '▶️ OPEN MENU'}
            </button>
            <h2 style={{ margin: 0, color: '#fff', fontSize: '18px' }}>🚀 QUANTUM MASTER TERMINAL GRID</h2>
          </div>
          <span style={{ color: '#10b981', fontWeight: 'bold', fontSize: '14px' }}>STATUS: ACTIVE</span>
        </div>

        {/* Dynamic Navigation View Router Switch */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {activeTab === 'DASHBOARD' && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, minmax(0, 1fr))', gap: '16px' }}>
                {metrics.map((metric) => (
                  <div key={metric.label} style={{ background: '#111827', border: '1px solid #374151', borderRadius: '14px', padding: '18px' }}>
                    <p style={{ margin: 0, color: '#9ca3af', fontSize: '12px', letterSpacing: '1px' }}>{metric.label}</p>
                    <p style={{ margin: '10px 0 0', fontSize: '28px', fontWeight: '700', color: metric.color }}>{metric.count}</p>
                  </div>
                ))}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : '0.9fr 1.1fr', gap: '20px' }}>
                <div style={{ background: '#111827', border: '1px solid #374151', borderRadius: '16px', padding: '24px' }}>
                  <h3 style={{ margin: '0 0 14px', color: '#fff' }}>DEVICE CONTROL SUMMARY</h3>
                  <p style={{ margin: '0 0 18px', color: '#9ca3af' }}>Selected device: <strong>{selectedDevice}</strong></p>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, minmax(0, 1fr))', gap: '12px' }}>
                    {[
                      { label: 'NODE HEALTH', value: 'Operational', color: '#10b981' },
                      { label: 'BATTERY', value: '92%', color: '#38b2f6' },
                      { label: 'NETWORK', value: '5G', color: '#f59e0b' },
                      { label: 'ACTIVITY', value: 'HIGH', color: '#ef4444' }
                    ].map((item) => (
                      <div key={item.label} style={{ background: '#1f2937', borderRadius: '12px', padding: '16px' }}>
                        <p style={{ margin: 0, color: '#9ca3af', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '1px' }}>{item.label}</p>
                        <p style={{ margin: '10px 0 0', fontSize: '18px', fontWeight: '700', color: item.color }}>{item.value}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: '#111827', border: '1px solid #374151', borderRadius: '16px', padding: '24px' }}>
                  <h3 style={{ margin: '0 0 14px', color: '#fff' }}>LIVE DEVICE NETWORK</h3>
                  <div style={{ display: 'grid', gap: '14px' }}>
                    {['IPhone16 Pro MAX', 'Pixel 8 Pro', 'Galaxy S24 Ultra', 'OnePlus 12'].map((device) => (
                      <button key={device} onClick={() => setSelectedDevice(device)} style={{ width: '100%', textAlign: 'left', padding: '14px 18px', borderRadius: '12px', border: selectedDevice === device ? '1px solid #10b981' : '1px solid #374151', background: selectedDevice === device ? '#0f172a' : '#111827', color: '#fff', cursor: 'pointer' }}>
                        {device}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'SMS_ENGINE' && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <div style={{ background: '#111827', border: '1px solid #374151', borderRadius: '16px', padding: '24px' }}>
                <h3 style={{ margin: '0 0 14px', color: '#fff' }}>BULK SMS ENGINE</h3>
                <p style={{ margin: '0 0 18px', color: '#9ca3af' }}>Craft a broadcast message and send it to your selected SMS target list.</p>
                <textarea placeholder="Write command or broadcast message..." rows={8} style={{ width: '100%', background: '#0f172a', border: '1px solid #374151', borderRadius: '12px', padding: '18px', color: '#fff', resize: 'vertical', fontFamily: 'monospace' }} />
                <button style={{ marginTop: '16px', padding: '14px 20px', borderRadius: '10px', border: 'none', background: '#10b981', color: '#000', fontWeight: '700', cursor: 'pointer' }}>SEND SMS PAYLOAD</button>
              </div>
            </div>
          )}

          {activeTab === 'USER_MGMT' && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <div style={{ background: '#111827', border: '1px solid #374151', borderRadius: '16px', padding: '24px' }}>
                <h3 style={{ margin: '0 0 14px', color: '#fff' }}>USER CONFIG SETUP</h3>
                <p style={{ margin: '0 0 18px', color: '#9ca3af' }}>Review active operator permissions and update device access rules.</p>
                <div style={{ display: 'grid', gap: '12px' }}>
                  {[
                    { name: 'Admin', role: 'Full Access', status: 'Online' },
                    { name: 'Field Node', role: 'Read / Write', status: 'Idle' },
                    { name: 'Monitor', role: 'Read Only', status: 'Offline' }
                  ].map((user) => (
                    <div key={user.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 18px', borderRadius: '12px', background: '#0f172a', border: '1px solid #374151' }}>
                      <div>
                        <p style={{ margin: 0, color: '#fff', fontWeight: '700' }}>{user.name}</p>
                        <p style={{ margin: '6px 0 0', color: '#9ca3af', fontSize: '13px' }}>{user.role}</p>
                      </div>
                      <span style={{ color: user.status === 'Online' ? '#10b981' : user.status === 'Idle' ? '#f59e0b' : '#9ca3af', fontWeight: '700' }}>{user.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'REMOTE_CTRL' && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <div style={{ background: '#111827', border: '1px solid #374151', borderRadius: '16px', padding: '24px' }}>
                <h3 style={{ margin: '0 0 14px', color: '#fff' }}>REMOTE CTRL</h3>
                <p style={{ margin: '0 0 18px', color: '#9ca3af' }}>Choose a device and send remote commands instantly.</p>
                <div style={{ display: 'grid', gap: '14px' }}>
                  <select value={selectedDevice} onChange={(e) => setSelectedDevice(e.target.value)} style={{ width: '100%', padding: '14px', borderRadius: '12px', background: '#0f172a', color: '#fff', border: '1px solid #374151', outline: 'none' }}>
                    {['IPhone16 Pro MAX', 'Pixel 8 Pro', 'Galaxy S24 Ultra', 'OnePlus 12'].map((device) => (
                      <option key={device} value={device}>{device}</option>
                    ))}
                  </select>
                  <div style={{ display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, minmax(0, 1fr))', gap: '12px' }}>
                    {['LOCK', 'WIPE', 'REBOOT'].map((action) => (
                      <button key={action} style={{ padding: '14px', borderRadius: '12px', border: 'none', background: '#10b981', color: '#000', fontWeight: '700', cursor: 'pointer' }}>{action}</button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'SYSTEM_LOGS' && (
            <div style={{ display: 'grid', gap: '20px' }}>
              <div style={{ background: '#111827', border: '1px solid #374151', borderRadius: '16px', padding: '24px' }}>
                <h3 style={{ margin: '0 0 14px', color: '#fff' }}>SYSTEM LOGS</h3>
                <p style={{ margin: '0 0 18px', color: '#9ca3af' }}>Recent events and telemetry across the command center.</p>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {[
                    { time: '08:42', event: 'Node 04 reported incoming SMS payload.' },
                    { time: '08:37', event: 'Broadcast engine initialized and ready.' },
                    { time: '08:28', event: 'User Admin logged in to master terminal.' },
                    { time: '08:10', event: 'Remote lock command queued for IPhone16 Pro MAX.' }
                  ].map((log, index) => (
                    <div key={index} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', padding: '14px 18px', borderRadius: '12px', background: '#0f172a', border: '1px solid #374151' }}>
                      <span style={{ color: '#9ca3af', fontSize: '13px' }}>{log.time}</span>
                      <span style={{ color: '#fff', fontSize: '14px' }}>{log.event}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [authenticated, setAuthenticated] = useState(false);

  return authenticated ? <MainMasterHub onLogout={() => setAuthenticated(false)} /> : <AdminLoginLock onAuthSuccess={() => setAuthenticated(true)} />;
}

export default App;
