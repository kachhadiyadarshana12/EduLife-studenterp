import React, { useState } from 'react';

const initialStudents = [
  { id: '10A001', name: 'Alfie Thompson', gender: 'M', status: 'present', img: 'https://images.unsplash.com/photo-1544717297-fa95b3ee51f3?w=100&h=100&fit=crop' },
  { id: '10A002', name: 'Beatrice Lane', gender: 'F', status: 'present', img: 'https://images.unsplash.com/photo-1546525848-3ce03ca516f6?w=100&h=100&fit=crop' },
  { id: '10A003', name: 'Caleb Morgan', gender: 'M', status: 'absent', img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop' },
  { id: '10A004', name: 'Daisy Miller', gender: 'F', status: 'late', img: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop' },
  { id: '10A005', name: 'Ethan Hunt', gender: 'M', status: 'present', img: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop' },
  { id: '10A006', name: 'Faith Collins', gender: 'F', status: 'present', img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop' },
  { id: '10A007', name: 'Gavin Scott', gender: 'M', status: 'present', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop' },
  { id: '10A008', name: 'Hannah Brown', gender: 'F', status: 'absent', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
  { id: '10A009', name: 'Ian Wright', gender: 'M', status: 'late', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop' },
  { id: '10A010', name: 'Julia Roberts', gender: 'F', status: 'present', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop' },
  { id: '10A011', name: 'Kevin Durant', gender: 'M', status: 'present', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop' },
  { id: '10A012', name: 'Lily Evans', gender: 'F', status: 'present', img: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop' }
];

const intensity = [20, 50, 80, 100, 30, 90, 0, 70, 85, 95, 100, 40, 80, 0, 90, 100, 95, 80, 85, 75, 0, 100, 90, 80, 85, 95, 60, 0, 90, 100, 95];

export default function Attendance() {
  const [students, setStudents] = useState(initialStudents);
  const [filterGender, setFilterGender] = useState('ALL');
  const [smsLogs, setSmsLogs] = useState([
    { name: 'Leo Vance', phone: '+1 455-0922', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBhNADcaN5zkvgf5a1pbxgXjMtlb8mk5292ar2vexpUiHnCry4RZlkohDj2tu1unbuhJr1c-fJWciMsN24o9gN0UQB8_Ic--alfErlzN1aqTLN5e7PdLgVvbEQb5237MHDVRCh_Ar81ZA_WK4zriHT2mk8beeibzH2FGwEe7KTRIqs__tD2ijjGQmEVe3cbUpw5YB3mDpjk9ABhLajcS3DxLuSkoedDoEiRnRN6xVKVg5CmHOblOk5Ubf75Q_uPT0cnUX2krw3I1xM', sent: false },
    { name: 'Elena Rossi', phone: '+1 455-0391', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBg0EmNFYUWF20HxmLzU-8sXXmfP7_trrlVIdqt_E2NfH00gHavL6-uakgMH3dGmLKDyReOv5GsatbTo3bQXp9FwqSxM07k27-ZuwjE6oqQB9QHD3PFAUoRB8aCosk2GG5Czv1pgwI1sqG_Pgmi0RJRkIKGE9holueQTv6297cInD4znrTXZTWWlu-bpcnPx7JYD7Q5MoCVezzZYCfGyIeNcLeiVBf8oBiHH48GTG1m82YY22_FhiI24jKb7ZSLrPNSu2qRdlch55E', sent: false },
    { name: 'Marcus Chen', phone: 'Sent: 09:15 AM', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBppLxlbwrtaGZMg8E86oF3LmvAp5rWUysnW2wIto-Lh2-T3JEhJR_8ZgzrnnBWBkJ6rlo1ISlw7gkSmI1nY5dLnaODAAMLZP0CpAlzhypntrPX76HLcKveQywEsAq-JiC6MiRW0yWu1Vwe5b6YSo52KluuTCHkGAlGOdORHcacUtb6Wn57Ya0VXPo7LgxPYCQlqkhfMxNmw12WCESoxM3mBJieRZl9qdtqwirF5rTVBJxY0lzFbnUNItM38cDzp0Z2mGzO6CrIvOg', sent: true }
  ]);

  const handleStatusChange = (id, newStatus) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  const sendSms = (index) => {
    setSmsLogs(prev => prev.map((s, idx) => idx === index ? { ...s, sent: true } : s));
  };

  const sendAllSms = () => {
    setSmsLogs(prev => prev.map(s => ({ ...s, sent: true })));
    alert('All attendance alert messages have been sent to parents!');
  };

  const saveAttendance = () => {
    alert('Attendance data has been securely saved to the database!');
  };

  const filteredStudents = students.filter(s => {
    if (filterGender === 'ALL') return true;
    return s.gender === (filterGender === 'BOYS' ? 'M' : 'F');
  });

  const presentCount = students.filter(s => s.status === 'present').length;
  const absentCount = students.filter(s => s.status === 'absent').length;
  const lateCount = students.filter(s => s.status === 'late').length;

  return (
    <div className="space-y-lg max-w-max-container mx-auto">
      {/* Dashboard Stats & Context */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
        <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30">
          <p className="text-secondary font-label-caps text-label-caps mb-1">Current Session</p>
          <div className="flex items-center justify-between">
            <h3 className="font-headline-md text-headline-md text-primary font-bold">Grade 10-A</h3>
            <span className="material-symbols-outlined text-primary-container text-[28px]">groups</span>
          </div>
          <div className="mt-4 flex items-center text-body-sm">
            <span className="text-on-surface-variant">Class Teacher: </span>
            <span className="ml-2 font-semibold text-primary">Robert Wilson</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30">
          <p className="text-secondary font-label-caps text-label-caps mb-1">Total Students</p>
          <div className="flex items-center justify-between">
            <h3 className="font-headline-md text-headline-md text-primary font-bold">{students.length}</h3>
            <div className="bg-secondary-container/30 px-2 py-1 rounded text-[10px] text-secondary font-bold font-label-caps">ACTIVE Roster</div>
          </div>
          <div className="mt-4 w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full" style={{ width: '100%' }}></div>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30">
          <p className="text-secondary font-label-caps text-label-caps mb-1">Present Today</p>
          <div className="flex items-center justify-between">
            <h3 className="font-headline-md text-headline-md text-primary font-bold">{presentCount + lateCount}</h3>
            <span className="text-primary font-bold text-sm">
              {((presentCount + lateCount) / students.length * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-4 w-full bg-surface-container-high h-2 rounded-full overflow-hidden">
            <div className="bg-primary h-full" style={{ width: `${((presentCount + lateCount) / students.length * 100)}%` }}></div>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30">
          <p className="text-secondary font-label-caps text-label-caps mb-1">Absentees</p>
          <div className="flex items-center justify-between">
            <h3 className="font-headline-md text-headline-md text-error font-bold">{absentCount}</h3>
            <span className="text-error font-bold text-sm">
              {(absentCount / students.length * 100).toFixed(1)}%
            </span>
          </div>
          <div className="mt-4 flex">
            <span className="px-2 py-0.5 bg-error-container text-on-error-container text-[10px] font-bold rounded uppercase font-label-caps">Urgently Notify</span>
          </div>
        </div>
      </div>

      {/* Content Grid: Heatmap + Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Monthly Heatmap Trends */}
        <div className="lg:col-span-2 bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-md mb-6">
            <h2 className="font-title-sm text-title-sm text-primary font-bold">Monthly Attendance Heatmap</h2>
            <div className="flex space-x-2">
              <button className="px-3 py-1 text-body-sm font-medium border border-outline-variant rounded-lg hover:bg-surface-container-low">October 2023</button>
              <button className="p-1 border border-outline-variant rounded-lg hover:bg-surface-container-low flex items-center justify-center"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
              <button className="p-1 border border-outline-variant rounded-lg hover:bg-surface-container-low flex items-center justify-center"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
              <div key={day} className={`text-center font-label-caps text-label-caps ${day === 'Sun' ? 'text-error' : 'text-secondary'}`}>{day}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-2">
            {intensity.map((val, index) => {
              let bgClass = '';
              if (val === 0) {
                bgClass = 'bg-surface-container-highest text-secondary opacity-30';
              } else if (val <= 30) {
                bgClass = 'bg-primary-fixed/20 text-on-surface-variant';
              } else if (val <= 60) {
                bgClass = 'bg-primary-fixed/50 text-primary';
              } else if (val <= 85) {
                bgClass = 'bg-primary-fixed text-primary';
              } else {
                bgClass = 'bg-primary text-white shadow-lg';
              }
              return (
                <div 
                  key={index} 
                  className={`aspect-square rounded flex items-center justify-center text-[10px] font-bold cursor-help transition-all hover:scale-110 ${bgClass}`}
                >
                  {index + 1}
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex items-center justify-end space-x-4 text-[10px] font-bold text-secondary uppercase tracking-wider font-label-caps">
            <span>Low</span>
            <div className="flex space-x-1">
              <div className="w-4 h-4 rounded bg-primary-fixed/20"></div>
              <div className="w-4 h-4 rounded bg-primary-fixed/50"></div>
              <div className="w-4 h-4 rounded bg-primary-fixed"></div>
              <div className="w-4 h-4 rounded bg-primary-container"></div>
              <div className="w-4 h-4 rounded bg-primary"></div>
            </div>
            <span>High</span>
          </div>
        </div>

        {/* SMS Notification Panel */}
        <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-title-sm text-title-sm text-primary font-bold">SMS Alerts</h2>
              <span className="material-symbols-outlined text-secondary">chat</span>
            </div>
            <p className="text-body-sm text-on-surface-variant italic mb-4">
              Template: "Dear Parent, your child [Name] was absent from Grade 10-A on [Date]. Please provide a reason."
            </p>
            <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {smsLogs.map((log, index) => (
                <div 
                  key={index} 
                  className={`p-3 rounded-lg border flex items-center justify-between transition-opacity ${
                    log.sent 
                      ? 'bg-primary-container/5 border-outline-variant/20 opacity-60' 
                      : 'bg-error-container/20 border-error-container'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <img className="w-10 h-10 rounded-full border border-outline-variant object-cover" alt={log.name} src={log.img} />
                    <div>
                      <p className="font-semibold text-body-sm text-on-surface">{log.name}</p>
                      <p className="text-[11px] text-secondary">{log.phone}</p>
                    </div>
                  </div>
                  {log.sent ? (
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                  ) : (
                    <button 
                      onClick={() => sendSms(index)}
                      className="p-2 bg-primary text-on-primary rounded-lg shadow hover:opacity-90 transition-all active:scale-95 flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-sm">send</span>
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
          <button 
            onClick={sendAllSms}
            className="mt-6 w-full py-3 bg-primary-container text-on-primary-container font-bold rounded-xl flex items-center justify-center space-x-2 hover:bg-primary-container/80 transition-colors"
          >
            <span className="material-symbols-outlined">mail</span>
            <span>SEND ALL ALERTS</span>
          </button>
        </div>
      </div>

      {/* Student Attendance Grid */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden">
        <div className="p-lg border-b border-outline-variant/30 flex flex-col sm:flex-row items-start sm:items-center justify-between bg-surface-container-low/50 gap-md">
          <div className="flex items-center space-x-4">
            <h2 className="font-title-sm text-title-sm text-primary font-bold">Student Attendance Grid</h2>
            <span className="px-3 py-1 bg-surface-container-highest text-primary font-bold text-[10px] rounded-full uppercase font-label-caps">OCT 24, 2026</span>
          </div>
          <div className="flex items-center space-x-3 w-full sm:w-auto justify-between sm:justify-start">
            <div className="flex rounded-lg border border-outline-variant overflow-hidden bg-white">
              {['ALL', 'BOYS', 'GIRLS'].map(g => (
                <button 
                  key={g} 
                  onClick={() => setFilterGender(g)}
                  className={`px-4 py-2 text-xs font-bold transition-all ${filterGender === g ? 'bg-primary text-white' : 'text-secondary hover:bg-surface-container-low'}`}
                >
                  {g}
                </button>
              ))}
            </div>
            <button 
              onClick={saveAttendance}
              className="flex items-center space-x-2 px-4 py-2.5 bg-primary text-on-primary rounded-lg font-bold shadow-sm hover:scale-[1.02] transition-transform active:scale-95"
            >
              <span className="material-symbols-outlined text-sm">save</span>
              <span>SAVE ATTENDANCE</span>
            </button>
          </div>
        </div>
        <div className="p-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-lg max-h-[600px] overflow-y-auto custom-scrollbar pr-2">
            {filteredStudents.map((s) => (
              <div 
                key={s.id} 
                className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 flex items-center space-x-4 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="relative">
                  <img src={s.img} className={`w-16 h-16 rounded-full border-2 ${s.status === 'present' ? 'border-primary' : (s.status === 'absent' ? 'border-error' : 'border-tertiary')} object-cover`} alt={s.name} />
                  <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${s.status === 'present' ? 'bg-primary' : (s.status === 'absent' ? 'bg-error' : 'bg-tertiary')} flex items-center justify-center`}>
                    <span className="material-symbols-outlined text-[12px] text-white">
                      {s.status === 'present' ? 'check' : (s.status === 'absent' ? 'close' : 'schedule')}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-on-surface text-body-sm mb-1 truncate">{s.name}</p>
                  <p className="text-[10px] text-secondary font-bold uppercase mb-3">ID: {s.id}</p>
                  <div className="flex items-center space-x-1">
                    {[
                      { key: 'present', label: 'P', colorClass: 'bg-primary border-primary text-white' },
                      { key: 'absent', label: 'A', colorClass: 'bg-error border-error text-white' },
                      { key: 'late', label: 'L', colorClass: 'bg-tertiary border-tertiary text-white' }
                    ].map(btn => (
                      <button 
                        key={btn.key}
                        onClick={() => handleStatusChange(s.id, btn.key)}
                        className={`flex-1 py-1 text-[10px] font-bold rounded border transition-all ${s.status === btn.key ? btn.colorClass : 'border-outline-variant text-secondary hover:bg-surface-container-low'}`}
                      >
                        {btn.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
