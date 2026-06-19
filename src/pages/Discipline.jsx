import React, { useState } from 'react';

const initialTimeline = [
  {
    id: 1,
    title: 'Vandalism (Science Lab)',
    student: 'Julian Reed (Grade 10-B)',
    severity: 'Major',
    description: 'Intentional damage to glass apparatus during the chemistry elective. Three witnesses present.',
    date: 'Oct 24, 2026',
    reportedBy: 'Reported by Dr. Aris',
    status: 'Investigation'
  },
  {
    id: 2,
    title: 'Uniform Violation',
    student: 'Emma Watson (Grade 8-A)',
    severity: 'Minor',
    description: 'Repeated failure to wear formal tie during morning assembly after two verbal warnings.',
    date: 'Oct 23, 2026',
    reportedBy: 'Reported by Admin',
    status: 'Resolved'
  },
  {
    id: 3,
    title: 'Late Arrival',
    student: 'Lucas Moore (Grade 12-C)',
    severity: 'Minor',
    description: 'Arrived 45 minutes late for classes. Transport issue cited.',
    date: 'Oct 20, 2026',
    reportedBy: 'Reported by Security',
    status: 'Resolved (Parent Confirmed)'
  }
];

export default function Discipline() {
  const [timeline, setTimeline] = useState(initialTimeline);
  const [filterSeverity, setFilterSeverity] = useState('All');
  const [studentName, setStudentName] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [incidentTime, setIncidentTime] = useState('');
  const [severity, setSeverity] = useState('Minor');
  const [description, setDescription] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!studentName || !description) return;

    const newIncident = {
      id: Date.now(),
      title: description.substring(0, 30) + (description.length > 30 ? '...' : ''),
      student: studentName,
      severity: severity,
      description: description,
      date: incidentDate || new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      reportedBy: 'Reported by Admin. Sarah',
      status: severity === 'Major' ? 'Investigation' : 'Resolved'
    };

    setTimeline([newIncident, ...timeline]);
    
    // Reset form
    setStudentName('');
    setIncidentDate('');
    setIncidentTime('');
    setSeverity('Minor');
    setDescription('');
    alert('Incident reported and appended to timeline!');
  };

  const filteredTimeline = timeline.filter(item => {
    if (filterSeverity === 'All') return true;
    return item.severity.toLowerCase() === filterSeverity.toLowerCase();
  });

  return (
    <div className="p-lg max-w-max-container mx-auto w-full space-y-lg">
      {/* Header & Action */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-xl gap-md">
        <div>
          <h1 className="font-display-lg text-display-lg text-primary mb-xs font-bold">Discipline &amp; Behavior Log</h1>
          <p className="font-body-md text-secondary max-w-2xl">Monitor institutional conduct, track incident resolutions, and manage sensitive student behavioral data with structured oversight.</p>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Summary Stats (Top Row) */}
        <div className="col-span-12 md:col-span-3 bento-card bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <p className="font-label-caps text-label-caps text-secondary mb-xs font-bold">Open Cases</p>
            <h3 className="font-display-lg text-display-lg text-primary font-bold">{timeline.filter(t => t.status.includes('Investigation')).length}</h3>
          </div>
          <div className="mt-md flex items-center gap-xs text-error font-data-tabular">
            <span className="material-symbols-outlined text-[18px]">trending_up</span>
            <span>+4 since last week</span>
          </div>
        </div>
        <div className="col-span-12 md:col-span-3 bento-card bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <p className="font-label-caps text-label-caps text-secondary mb-xs font-bold">Major Incidents</p>
            <h3 className="font-display-lg text-display-lg text-error font-bold">{timeline.filter(t => t.severity === 'Major').length}</h3>
          </div>
          <div className="mt-md flex items-center gap-xs text-primary font-data-tabular">
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
            <span>2 under review</span>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 bento-card bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/30">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-label-caps text-label-caps text-secondary mb-xs font-bold">Incident Trend</p>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Weekly Overview</h3>
            </div>
            <span className="material-symbols-outlined text-outline">more_vert</span>
          </div>
          <div className="mt-md h-24 flex items-end gap-2 px-2">
            <div className="flex-1 bg-surface-container-high rounded-t-sm h-[40%] transition-all hover:bg-primary-container cursor-pointer"></div>
            <div className="flex-1 bg-surface-container-high rounded-t-sm h-[60%] transition-all hover:bg-primary-container cursor-pointer"></div>
            <div className="flex-1 bg-surface-container-high rounded-t-sm h-[30%] transition-all hover:bg-primary-container cursor-pointer"></div>
            <div className="flex-1 bg-surface-container-high rounded-t-sm h-[80%] transition-all hover:bg-primary-container cursor-pointer"></div>
            <div className="flex-1 bg-primary rounded-t-sm h-[50%] transition-all hover:bg-primary-container cursor-pointer"></div>
            <div className="flex-1 bg-surface-container-high rounded-t-sm h-[70%] transition-all hover:bg-primary-container cursor-pointer"></div>
            <div className="flex-1 bg-surface-container-high rounded-t-sm h-[45%] transition-all hover:bg-primary-container cursor-pointer"></div>
          </div>
        </div>

        {/* Main Content Left: Timeline */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden">
          <div className="p-lg border-b border-outline-variant/20 flex justify-between items-center">
            <h2 className="font-title-sm text-title-sm text-primary font-bold">Student Behavior Timeline</h2>
            <div className="flex gap-sm">
              <select 
                value={filterSeverity} 
                onChange={(e) => setFilterSeverity(e.target.value)} 
                className="bg-surface-container-low border-none rounded-lg font-label-caps text-label-caps text-secondary py-1 pl-2 pr-8 focus:ring-2 focus:ring-primary/20 outline-none"
              >
                <option>All</option>
                <option>Major</option>
                <option>Minor</option>
              </select>
            </div>
          </div>
          <div className="p-lg">
            <div className="relative timeline-line space-y-xl">
              {filteredTimeline.map((item) => (
                <div key={item.id} className="relative flex gap-lg items-start z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ring-4 ring-surface-container-lowest ${
                    item.severity === 'Major' ? 'bg-error-container text-error' : 'bg-secondary-container text-primary'
                  }`}>
                    <span className="material-symbols-outlined">{item.severity === 'Major' ? 'warning' : 'info'}</span>
                  </div>
                  <div className="flex-1 bg-surface rounded-xl p-md border border-outline-variant/20">
                    <div className="flex justify-between items-start mb-sm">
                      <div>
                        <h4 className="font-title-sm text-title-sm text-on-surface font-bold">{item.title}</h4>
                        <p className="font-body-sm text-secondary">Student: <span className="font-bold text-primary">{item.student}</span></p>
                      </div>
                      <span className={`severity-chip ${item.severity === 'Major' ? 'bg-error/10 text-error' : 'bg-secondary/10 text-secondary'}`}>
                        {item.severity}
                      </span>
                    </div>
                    <p className="font-body-md text-on-surface-variant mb-md">{item.description}</p>
                    <div className="flex flex-wrap items-center justify-between gap-md pt-md border-t border-outline-variant/20">
                      <div className="flex items-center gap-md">
                        <div className="flex items-center gap-xs">
                          <span className="material-symbols-outlined text-[18px] text-secondary">calendar_today</span>
                          <span className="font-data-tabular text-secondary">{item.date}</span>
                        </div>
                        <div className="flex items-center gap-xs">
                          <span className="material-symbols-outlined text-[18px] text-secondary">person_outline</span>
                          <span className="font-data-tabular text-secondary">{item.reportedBy}</span>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full font-label-caps text-label-caps ${
                        item.status.includes('Resolved') ? 'bg-primary/10 text-primary' : 'bg-surface-container-highest text-on-secondary-container'
                      }`}>
                        Status: {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar: Reporting Form */}
        <div className="col-span-12 lg:col-span-4 space-y-lg">
          <div className="bg-surface-container-lowest rounded-xl shadow-lg border border-primary/20 p-lg">
            <div className="flex items-center gap-sm mb-lg">
              <span className="material-symbols-outlined text-primary">add_notes</span>
              <h2 className="font-title-sm text-title-sm text-primary font-bold">New Incident Log</h2>
            </div>
            <form onSubmit={handleSubmit} className="space-y-md">
              <div className="space-y-xs">
                <label className="font-label-caps text-label-caps text-secondary font-bold">Student ID / Name</label>
                <input 
                  className="w-full rounded-lg border border-outline-variant focus:ring-primary focus:border-primary font-body-md py-2 px-3 outline-none" 
                  placeholder="Search student..." 
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-md">
                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-secondary font-bold">Date</label>
                  <input 
                    className="w-full rounded-lg border border-outline-variant focus:ring-primary focus:border-primary font-body-md py-2 px-3 outline-none" 
                    type="date"
                    value={incidentDate}
                    onChange={(e) => setIncidentDate(e.target.value)}
                  />
                </div>
                <div className="space-y-xs">
                  <label className="font-label-caps text-label-caps text-secondary font-bold">Time</label>
                  <input 
                    className="w-full rounded-lg border border-outline-variant focus:ring-primary focus:border-primary font-body-md py-2 px-3 outline-none" 
                    type="time"
                    value={incidentTime}
                    onChange={(e) => setIncidentTime(e.target.value)}
                  />
                </div>
              </div>
              <div className="space-y-xs">
                <label className="font-label-caps text-label-caps text-secondary font-bold">Severity Level</label>
                <div className="flex gap-sm">
                  <button 
                    className={`flex-1 py-2 rounded-lg border transition-colors font-label-caps text-label-caps font-bold ${
                      severity === 'Minor' 
                        ? 'bg-primary-container text-on-primary-container border-primary' 
                        : 'border-outline-variant text-secondary hover:bg-surface-container'
                    }`} 
                    type="button"
                    onClick={() => setSeverity('Minor')}
                  >
                    Minor
                  </button>
                  <button 
                    className={`flex-1 py-2 rounded-lg border transition-colors font-label-caps text-label-caps font-bold ${
                      severity === 'Major' 
                        ? 'border-error bg-error/10 text-error font-bold' 
                        : 'border-outline-variant text-secondary hover:bg-surface-container'
                    }`} 
                    type="button"
                    onClick={() => setSeverity('Major')}
                  >
                    Major
                  </button>
                </div>
              </div>
              <div className="space-y-xs">
                <label className="font-label-caps text-label-caps text-secondary font-bold">Description</label>
                <textarea 
                  className="w-full rounded-lg border border-outline-variant focus:ring-primary focus:border-primary font-body-md p-3 outline-none" 
                  placeholder="Detail the observed behavior..." 
                  rows="4"
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                ></textarea>
              </div>
              <div className="space-y-xs">
                <label className="font-label-caps text-label-caps text-secondary font-bold">Supporting Files</label>
                <div className="border-2 border-dashed border-outline-variant rounded-lg p-md text-center hover:bg-surface-container-low cursor-pointer transition-colors">
                  <span className="material-symbols-outlined text-secondary">upload_file</span>
                  <p className="font-label-caps text-label-caps text-secondary mt-xs font-bold">Drop files to upload</p>
                </div>
              </div>
              <button className="w-full bg-primary text-on-primary py-3 rounded-lg font-label-caps text-label-caps shadow-md hover:bg-primary-container transition-all active:scale-95 font-bold" type="submit">
                Submit Formal Report
              </button>
            </form>
          </div>

          {/* Privacy disclaimer card */}
          <div className="bg-surface-container-highest/30 rounded-xl p-md border border-outline-variant/30 bg-surface-container-lowest">
            <div className="flex gap-sm items-start">
              <span className="material-symbols-outlined text-primary text-[20px]">security</span>
              <div>
                <h4 className="font-label-caps text-label-caps text-primary mb-1 font-bold">Privacy &amp; Data Handling</h4>
                <p className="font-body-sm text-on-surface-variant text-[12px] leading-relaxed">
                  All behavior logs are encrypted and strictly confidential. Incident reports are accessible only by authorized personnel (Principal, Counselor, and assigned Teachers). Ensure factual accuracy before submission.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Stats / Legend */}
      <div className="mt-xl pt-lg border-t border-outline-variant/20 flex flex-wrap gap-xl">
        <div className="flex items-center gap-sm">
          <div className="w-3 h-3 rounded-full bg-error"></div>
          <span className="font-label-caps text-label-caps text-secondary font-bold">Major: Safety risk, property damage, or severe bullying.</span>
        </div>
        <div className="flex items-center gap-sm">
          <div className="w-3 h-3 rounded-full bg-secondary"></div>
          <span className="font-label-caps text-label-caps text-secondary font-bold">Minor: Dress code, tardiness, or minor classroom disruption.</span>
        </div>
        <div className="flex items-center gap-sm ml-auto">
          <span className="font-body-sm text-secondary font-semibold">Total logs this semester: 142</span>
        </div>
      </div>
    </div>
  );
}
