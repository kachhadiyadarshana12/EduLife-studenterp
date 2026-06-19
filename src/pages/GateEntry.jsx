import React, { useState, useEffect } from 'react';

const initialLogs = [
  { id: 'JD-8821', name: 'John Doe', role: 'Student', grade: 'Grade 10-A', timeIn: '08:15 AM', timeOut: '--:--', mode: 'RFID', icon: 'credit_card', status: 'In Campus' },
  { id: 'AS-9214', name: 'Alice Smith', role: 'Student', grade: 'Grade 12-C', timeIn: '07:55 AM', timeOut: '02:30 PM', mode: 'Biometric', icon: 'fingerprint', status: 'Left Campus' },
  { id: 'MR-01', name: 'Michael Ross', role: 'Visitor (Parent)', grade: 'Visitor', timeIn: '10:45 AM', timeOut: '--:--', mode: 'Manual', icon: 'edit_note', status: 'In Campus' },
  { id: 'KJ-1029', name: 'Kevin Johnson', role: 'Student', grade: 'Grade 09-B', timeIn: '08:20 AM', timeOut: '--:--', mode: 'RFID', icon: 'credit_card', status: 'In Campus' }
];

const initialVisitors = [
  { id: 1, name: 'Robert Wilson', purpose: 'Meeting Principal', timeIn: '09:30 AM', timeOut: '', status: 'In Campus' },
  { id: 2, name: 'Sara Miller', purpose: 'Fee Submission', timeIn: '10:15 AM', timeOut: '', status: 'In Campus' },
  { id: 3, name: 'Mark Thompson', purpose: 'Maintenance', timeIn: '08:00 AM', timeOut: '08:45 AM', status: 'Completed' }
];

export default function GateEntry() {
  const [logs, setLogs] = useState(initialLogs);
  const [visitors, setVisitors] = useState(initialVisitors);
  const [liveTime, setLiveTime] = useState(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));

  // Gate Pass Form State
  const [studentId, setStudentId] = useState('');
  const [reason, setReason] = useState('Medical Emergency');
  const [timeOut, setTimeOut] = useState('');
  const [approvedBy, setApprovedBy] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      setLiveTime(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleVisitorCheckOut = (id) => {
    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setVisitors(prev => prev.map(v => 
      v.id === id ? { ...v, status: 'Completed', timeOut: currentTime } : v
    ));
  };

  const handleIssueGatePass = (e) => {
    e.preventDefault();
    if (!studentId || !approvedBy) return;

    alert(`Gate Pass Issued for ${studentId}!\nReason: ${reason}\nTime Out: ${timeOut || 'Immediately'}\nApproved by: ${approvedBy}`);
    
    // Clear form
    setStudentId('');
    setTimeOut('');
    setApprovedBy('');
  };

  const activeVisitors = visitors.filter(v => v.status === 'In Campus').length;

  return (
    <div className="p-lg max-w-[1440px] w-full mx-auto space-y-lg">
      {/* Page Header & KPIs */}
      <div className="mb-xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md mb-lg">
          <div>
            <h1 className="font-display-lg text-display-lg text-primary font-bold">Gate Entry/Exit Tracking</h1>
            <p className="text-secondary font-body-md">Real-time monitoring of campus traffic and visitor logs.</p>
          </div>
          <div className="flex gap-md">
            <button onClick={() => alert('Filtering logs roster...')} className="bg-surface-container-lowest border border-outline-variant px-lg py-2.5 rounded-lg text-primary font-bold flex items-center gap-sm hover:bg-surface transition-colors shadow-sm active:scale-95">
              <span className="material-symbols-outlined">filter_list</span> Filter Logs
            </button>
            <button onClick={() => alert('Daily gate report exported to printer.')} className="bg-primary text-white px-lg py-2.5 rounded-lg font-bold flex items-center gap-sm hover:opacity-90 transition-opacity shadow-lg active:scale-95">
              <span className="material-symbols-outlined">print</span> Export Daily Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          <div className="bg-surface-container-lowest p-lg rounded-xl custom-shadow border border-outline-variant/10">
            <p className="font-label-caps text-label-caps text-secondary uppercase mb-sm font-bold">Students in Campus</p>
            <div className="flex justify-between items-end">
              <h3 className="font-display-lg text-display-lg text-primary font-bold">1,248</h3>
              <span className="text-green-600 bg-green-50 px-sm py-xs rounded text-[10px] font-bold flex items-center mb-base font-label-caps">
                <span className="material-symbols-outlined text-xs mr-xs">arrow_upward</span> 92% Presence
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-lg rounded-xl custom-shadow border border-outline-variant/10">
            <p className="font-label-caps text-label-caps text-secondary uppercase mb-sm font-bold">Total Visitors Today</p>
            <div className="flex justify-between items-end">
              <h3 className="font-display-lg text-display-lg text-secondary font-bold">{42 + visitors.filter(v => v.status === 'Completed').length - 1}</h3>
              <span className="text-primary bg-primary/10 px-sm py-xs rounded text-[10px] font-bold flex items-center mb-base font-label-caps">
                <span className="material-symbols-outlined text-xs mr-xs">group</span> High Traffic
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-lg rounded-xl custom-shadow border border-outline-variant/10">
            <p className="font-label-caps text-label-caps text-secondary uppercase mb-sm font-bold">Pending Gate Passes</p>
            <div className="flex justify-between items-end">
              <h3 className="font-display-lg text-display-lg text-error font-bold">08</h3>
              <span className="text-error bg-error/10 px-sm py-xs rounded text-[10px] font-bold flex items-center mb-base font-label-caps">
                <span className="material-symbols-outlined text-xs mr-xs">warning</span> Urgent
              </span>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-lg rounded-xl custom-shadow border border-outline-variant/10">
            <p className="font-label-caps text-label-caps text-secondary uppercase mb-sm font-bold">Gate Security Status</p>
            <div className="flex justify-between items-center h-10">
              <div className="flex items-center gap-sm">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="font-title-sm text-title-sm text-green-700 font-bold">All Systems Online</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Bento Grid */}
      <div className="grid grid-cols-12 gap-lg h-full">
        {/* Main Log Table */}
        <div className="col-span-12 lg:col-span-8 space-y-lg">
          <div className="bg-surface-container-lowest rounded-xl custom-shadow border border-outline-variant/10 overflow-hidden">
            <div className="px-lg py-md border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low/50">
              <h3 className="font-title-sm text-title-sm text-primary font-bold font-title-sm">Real-Time Access Log</h3>
              <div className="flex items-center gap-sm">
                <span className="text-[11px] text-secondary font-bold uppercase font-label-caps">Live Feed: {liveTime}</span>
                <div className="w-2 h-2 bg-primary rounded-full animate-ping"></div>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low/30 border-b border-outline-variant/30">
                  <tr>
                    <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Student / Person</th>
                    <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Class / Dept</th>
                    <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Time In/Out</th>
                    <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Mode</th>
                    <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="px-lg py-md">
                        <div className="flex items-center gap-md">
                          <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary font-bold">
                            {log.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-body-md text-on-surface font-semibold">{log.name}</p>
                            <p className="text-[12px] text-secondary">ID: #{log.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-lg py-md font-data-tabular text-data-tabular text-secondary">{log.grade}</td>
                      <td className="px-lg py-md font-data-tabular text-data-tabular">
                        <span className="text-green-600">IN: {log.timeIn}</span><br />
                        <span className="text-secondary">OUT: {log.timeOut}</span>
                      </td>
                      <td className="px-lg py-md">
                        <span className="bg-surface-container px-sm py-xs rounded text-[11px] font-bold text-on-surface-variant flex items-center w-fit font-label-caps">
                          <span className="material-symbols-outlined text-[14px] mr-xs">{log.icon}</span> {log.mode}
                        </span>
                      </td>
                      <td className="px-lg py-md">
                        <span className={`px-sm py-xs rounded-full text-[11px] font-bold inline-block ${
                          log.status === 'In Campus' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-lg py-md bg-surface-container-low/20 flex justify-between items-center text-secondary border-t border-outline-variant/30">
              <span className="text-[12px]">Showing 1-4 of 1,290 entries</span>
              <div className="flex gap-sm">
                <button className="p-1 hover:bg-surface-container-low rounded border border-outline-variant/30 material-symbols-outlined text-sm flex items-center justify-center">chevron_left</button>
                <button className="p-1 hover:bg-surface-container-low rounded border border-outline-variant/30 material-symbols-outlined text-sm flex items-center justify-center">chevron_right</button>
              </div>
            </div>
          </div>

          {/* Security Insights Sparklines / Area Chart */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
            <div className="bg-surface-container-lowest p-lg rounded-xl border border-outline-variant/10 custom-shadow">
              <p className="font-label-caps text-label-caps text-secondary mb-md font-bold">Morning Arrival Peak</p>
              <div className="h-24 w-full flex items-end gap-1 px-base">
                <div className="bg-primary/20 hover:bg-primary w-full transition-all" style={{ height: '20%' }}></div>
                <div className="bg-primary/20 hover:bg-primary w-full transition-all" style={{ height: '35%' }}></div>
                <div className="bg-primary/20 hover:bg-primary w-full transition-all" style={{ height: '85%' }}></div>
                <div className="bg-primary/40 hover:bg-primary w-full transition-all" style={{ height: '100%' }}></div>
                <div className="bg-primary/20 hover:bg-primary w-full transition-all" style={{ height: '60%' }}></div>
                <div className="bg-primary/20 hover:bg-primary w-full transition-all" style={{ height: '30%' }}></div>
                <div className="bg-primary/20 hover:bg-primary w-full transition-all" style={{ height: '15%' }}></div>
              </div>
              <div className="flex justify-between mt-sm text-[10px] text-secondary font-bold uppercase font-label-caps">
                <span>07:00 AM</span>
                <span>08:30 AM</span>
                <span>10:00 AM</span>
              </div>
            </div>
            <div className="bg-surface-container-lowest p-lg rounded-xl border border-outline-variant/10 custom-shadow">
              <p className="font-label-caps text-label-caps text-secondary mb-md font-bold">Unauthorized Entry Attempts</p>
              <div className="flex items-center justify-between">
                <h4 className="font-display-lg text-display-lg text-error font-bold">0</h4>
                <div className="w-16 h-16 rounded-full border-4 border-green-100 flex items-center justify-center">
                  <span className="material-symbols-outlined text-green-600">verified_user</span>
                </div>
              </div>
              <p className="text-[12px] text-secondary mt-sm">No security breaches detected in the last 24 hours.</p>
            </div>
          </div>
        </div>

        {/* Side Panel: Gate Pass & Visitor Management */}
        <div className="col-span-12 lg:col-span-4 space-y-lg">
          {/* Manual Gate-Pass Request Form */}
          <div className="bg-surface-container-lowest p-lg rounded-xl custom-shadow border border-outline-variant/10 bg-surface-container-lowest">
            <div className="flex items-center gap-sm mb-lg">
              <span className="material-symbols-outlined text-primary">add_circle</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">New Gate Pass</h3>
            </div>
            <form onSubmit={handleIssueGatePass} className="space-y-md">
              <div>
                <label className="font-label-caps text-label-caps text-secondary block mb-xs font-bold">Search Student / ID</label>
                <input 
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-md py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                  placeholder="Start typing ID..." 
                  type="text"
                  required
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-md">
                <div>
                  <label className="font-label-caps text-label-caps text-secondary block mb-xs font-bold">Reason</label>
                  <select 
                    value={reason}
                    onChange={(e) => setReason(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-md py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-body-sm"
                  >
                    <option>Medical Emergency</option>
                    <option>Early Pick-up</option>
                    <option>Field Trip</option>
                    <option>Sports Event</option>
                  </select>
                </div>
                <div>
                  <label className="font-label-caps text-label-caps text-secondary block mb-xs font-bold">Time Out</label>
                  <input 
                    className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-md py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                    type="time"
                    value={timeOut}
                    onChange={(e) => setTimeOut(e.target.value)}
                  />
                </div>
              </div>
              <div>
                <label className="font-label-caps text-label-caps text-secondary block mb-xs font-bold">Approved By</label>
                <input 
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-md py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
                  placeholder="Coordinator Name" 
                  type="text"
                  required
                  value={approvedBy}
                  onChange={(e) => setApprovedBy(e.target.value)}
                />
              </div>
              <button className="w-full bg-primary text-white font-bold py-3 rounded-lg shadow hover:opacity-90 transition-all active:scale-[0.98]" type="submit">Issue Gate Pass</button>
            </form>
          </div>

          {/* Visitor Management Log */}
          <div className="bg-surface-container-lowest rounded-xl custom-shadow border border-outline-variant/10 overflow-hidden bg-surface-container-lowest">
            <div className="px-lg py-md border-b border-outline-variant/30 bg-surface-container-low/50">
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Recent Visitors ({activeVisitors} Active)</h3>
            </div>
            <div className="p-md space-y-md">
              {visitors.map((visitor) => (
                <div 
                  key={visitor.id} 
                  className={`flex items-center justify-between p-sm border border-outline-variant/20 rounded-lg bg-surface/50 transition-opacity ${
                    visitor.status === 'Completed' ? 'opacity-50 grayscale' : ''
                  }`}
                >
                  <div className="flex items-center gap-md">
                    <div className="w-10 h-10 rounded-lg bg-tertiary-container/10 flex items-center justify-center text-on-tertiary-container">
                      <span className="material-symbols-outlined text-[20px]">person</span>
                    </div>
                    <div>
                      <p className="font-body-md font-semibold text-on-surface">{visitor.name}</p>
                      <p className="text-[11px] text-secondary">Purpose: {visitor.purpose}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    {visitor.status === 'Completed' ? (
                      <>
                        <p className="text-[11px] font-bold text-secondary">Out: {visitor.timeOut || '08:45 AM'}</p>
                        <span className="text-gray-400 font-bold text-[10px] uppercase font-label-caps">Completed</span>
                      </>
                    ) : (
                      <>
                        <p className="text-[11px] font-bold text-primary">In: {visitor.timeIn}</p>
                        <button 
                          onClick={() => handleVisitorCheckOut(visitor.id)}
                          className="text-error font-bold text-[10px] uppercase hover:underline transition-all active:scale-95"
                        >
                          Check Out
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => alert('Full visitor logs viewer opened.')}
              className="w-full text-center py-3 text-primary font-bold text-[12px] hover:bg-surface transition-colors border-t border-outline-variant/30"
            >
              View All Visitor Logs
            </button>
          </div>

          {/* Security Alert Module */}
          <div className="bg-error-container/40 p-lg rounded-xl border border-error/20 bg-surface-container-lowest">
            <div className="flex items-start gap-md">
              <span className="material-symbols-outlined text-error" style={{ fontVariationSettings: "'FILL' 1" }}>report</span>
              <div>
                <h4 className="font-title-sm text-title-sm text-error font-bold">Security Protocol</h4>
                <p className="text-body-sm text-on-error-container mt-xs leading-relaxed">Ensure all manual entries are backed by physical ID verification. Multi-factor gate-pass required for students after 04:00 PM.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
