import React, { useState } from 'react';

const initialRoster = [
  { id: 'EDU-2024-002', name: 'Alice Watson', attendance: 'Present', gpa: '3.92', warning: false },
  { id: 'EDU-2024-041', name: 'Benjamin Carter', attendance: 'Present', gpa: '3.45', warning: false },
  { id: 'EDU-2024-089', name: 'Marcus Vane', attendance: 'Present', gpa: '3.88', warning: true },
  { id: 'EDU-2024-115', name: 'Sophia Sterling', attendance: 'Absent', gpa: '3.71', warning: false },
];

export default function TeacherPortal() {
  const [roster, setRoster] = useState(initialRoster);
  const [timetable, setTimetable] = useState([
    { period: 'Period 1', subject: 'Calculus Advanced', time: '08:30 AM - 09:30 AM', room: 'Lab 03' },
    { period: 'Period 2', subject: 'AP Chemistry', time: '09:45 AM - 10:45 AM', room: 'Science Hall A' },
    { period: 'Period 3', subject: 'Study Hall Seminar', time: '11:00 AM - 12:00 PM', room: 'Library Annex' },
  ]);

  const toggleAttendance = (id) => {
    setRoster(prev => prev.map(s => {
      if (s.id === id) {
        const nextAtt = s.attendance === 'Present' ? 'Absent' : s.attendance === 'Absent' ? 'Late' : 'Present';
        return { ...s, attendance: nextAtt };
      }
      return s;
    }));
  };

  const handleIssueWarning = (name) => {
    alert(`Behavioral infraction warning issued to ${name}. Incident logged and notified to student's parent.`);
  };

  return (
    <div className="flex-1 p-lg max-w-max-container mx-auto w-full space-y-lg">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md mb-xl">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold">Teacher Portal</h2>
          <p className="font-body-md text-body-md text-secondary mt-1">Class Teacher for: <span className="font-bold text-primary">Grade 10-C (Homeroom)</span></p>
        </div>
        <div className="flex gap-md">
          <button 
            onClick={() => alert('Daily class records exported to CSV.')}
            className="px-md py-2.5 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-lg hover:bg-surface-container-highest transition-all flex items-center gap-sm outline-none"
          >
            <span className="material-symbols-outlined text-[18px]">download</span> Export Roster
          </button>
          <button 
            onClick={() => alert('New assignment notification sent to Grade 10-C students.')}
            className="px-md py-2.5 bg-primary text-on-primary font-label-caps text-label-caps rounded-lg hover:brightness-110 transition-all flex items-center gap-sm shadow-md active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">assignment_add</span> Create Assignment
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
        <div className="bg-surface-container-lowest p-lg rounded-xl custom-shadow border border-outline-variant/10">
          <p className="font-label-caps text-label-caps text-secondary uppercase mb-sm font-bold">Class Attendance Today</p>
          <div className="flex justify-between items-end">
            <h3 className="font-display-lg text-display-lg text-primary font-bold">93.7%</h3>
            <span className="text-green-600 bg-green-50 px-sm py-xs rounded text-[10px] font-bold font-label-caps">Stable</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-lg rounded-xl custom-shadow border border-outline-variant/10">
          <p className="font-label-caps text-label-caps text-secondary uppercase mb-sm font-bold">Assignments to Grade</p>
          <div className="flex justify-between items-end">
            <h3 className="font-display-lg text-display-lg text-secondary font-bold">14</h3>
            <span className="text-amber-600 bg-amber-50 px-sm py-xs rounded text-[10px] font-bold font-label-caps">Due tomorrow</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-lg rounded-xl custom-shadow border border-outline-variant/10">
          <p className="font-label-caps text-label-caps text-secondary uppercase mb-sm font-bold">Active Lesson Units</p>
          <div className="flex justify-between items-end">
            <h3 className="font-display-lg text-display-lg text-primary font-bold">03</h3>
            <span className="text-primary bg-primary/10 px-sm py-xs rounded text-[10px] font-bold font-label-caps">Chemistry / Math</span>
          </div>
        </div>
        <div className="bg-surface-container-lowest p-lg rounded-xl custom-shadow border border-outline-variant/10">
          <p className="font-label-caps text-label-caps text-secondary uppercase mb-sm font-bold">Parent Messages</p>
          <div className="flex justify-between items-end">
            <h3 className="font-display-lg text-display-lg text-error font-bold">02</h3>
            <span className="text-error bg-error-container text-on-error-container px-sm py-xs rounded text-[10px] font-bold font-label-caps">New</span>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Left Column: Student Roster and Attendance check */}
        <div className="col-span-12 lg:col-span-8 space-y-lg">
          <div className="bg-surface-container-lowest rounded-xl custom-shadow border border-outline-variant/10 overflow-hidden bg-surface-container-lowest">
            <div className="px-lg py-md border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low/50">
              <h3 className="font-title-sm text-title-sm text-primary font-bold">Class Roster (Homeroom - Grade 10-C)</h3>
              <p className="text-[12px] text-secondary font-bold">Click Status to toggle</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low/30 border-b border-outline-variant/30">
                  <tr>
                    <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Student Name</th>
                    <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Current GPA</th>
                    <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Attendance Status</th>
                    <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/20">
                  {roster.map((student) => (
                    <tr key={student.id} className="hover:bg-surface-container-low/40 transition-colors">
                      <td className="px-lg py-md">
                        <div>
                          <p className="font-body-md text-on-surface font-semibold">{student.name}</p>
                          <p className="text-[12px] text-secondary">ID: #{student.id}</p>
                        </div>
                      </td>
                      <td className="px-lg py-md font-data-tabular text-data-tabular font-semibold">{student.gpa}</td>
                      <td className="px-lg py-md">
                        <button
                          onClick={() => toggleAttendance(student.id)}
                          className={`px-3 py-1 rounded-full text-[11px] font-bold transition-colors ${
                            student.attendance === 'Present' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                            student.attendance === 'Absent' ? 'bg-error-container text-on-error-container hover:bg-red-200' :
                            'bg-amber-100 text-amber-700 hover:bg-amber-200'
                          }`}
                        >
                          {student.attendance}
                        </button>
                      </td>
                      <td className="px-lg py-md">
                        <div className="flex gap-md">
                          <button
                            onClick={() => handleIssueWarning(student.name)}
                            className="text-xs text-error font-bold hover:underline flex items-center gap-xs"
                          >
                            <span className="material-symbols-outlined text-[16px]">gavel</span> Issue Warning
                          </button>
                          <button
                            onClick={() => alert(`Opening records for ${student.name}`)}
                            className="text-xs text-primary font-bold hover:underline flex items-center gap-xs"
                          >
                            <span className="material-symbols-outlined text-[16px]">open_in_new</span> Details
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Timetable & Inbox */}
        <div className="col-span-12 lg:col-span-4 space-y-lg">
          {/* Timetable schedule */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant/20 pb-md">
              <span className="material-symbols-outlined text-primary">calendar_today</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Today's Class Schedule</h3>
            </div>
            <div className="space-y-md">
              {timetable.map((t, idx) => (
                <div key={idx} className="p-md bg-surface-container-low/60 border border-outline-variant/20 rounded-lg">
                  <div className="flex justify-between items-start mb-xs">
                    <span className="text-[11px] font-bold text-primary uppercase font-label-caps">{t.period}</span>
                    <span className="text-[11px] font-bold text-secondary uppercase font-label-caps">{t.room}</span>
                  </div>
                  <h4 className="font-body-md font-bold text-on-surface">{t.subject}</h4>
                  <p className="text-[12px] text-secondary mt-xs">{t.time}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Teacher Inbox Notices */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant/20 pb-md">
              <span className="material-symbols-outlined text-primary">mail</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Parent Messages</h3>
            </div>
            <div className="space-y-md">
              <div className="p-md bg-surface-container-low/40 rounded-lg border border-outline-variant/20">
                <div className="flex justify-between items-center mb-xs">
                  <p className="font-body-sm font-bold text-on-surface">Sarah Vane (Marcus's Mother)</p>
                  <span className="text-[10px] text-secondary font-bold">10:14 AM</span>
                </div>
                <p className="text-[12px] text-secondary line-clamp-2">"Marcus had a mild fever yesterday. Please keep an eye on him during gym class."</p>
                <button onClick={() => alert('Replying to parent...')} className="text-primary font-bold text-xs mt-sm hover:underline">Reply to Sarah</button>
              </div>
              <div className="p-md bg-surface-container-low/40 rounded-lg border border-outline-variant/20">
                <div className="flex justify-between items-center mb-xs">
                  <p className="font-body-sm font-bold text-on-surface">Principal Vance</p>
                  <span className="text-[10px] text-secondary font-bold">Yesterday</span>
                </div>
                <p className="text-[12px] text-secondary line-clamp-2">"Please submit the monthly attendance registers by Friday afternoon."</p>
                <button onClick={() => alert('Notified: submit by Friday.')} className="text-primary font-bold text-xs mt-sm hover:underline">Acknowledge</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
