import React, { useState } from 'react';

export default function Reports() {
  const [academicYear, setAcademicYear] = useState('2023-2024');
  const [dateRange, setDateRange] = useState('Oct 01 - Oct 31, 2023');
  const [attendanceTrendData, setAttendanceTrendData] = useState([
    { day: 'MON', pct: '70%', height: '90%' },
    { day: 'TUE', pct: '85%', height: '95%' },
    { day: 'WED', pct: '75%', height: '88%' },
    { day: 'THU', pct: '90%', height: '98%' },
    { day: 'FRI', pct: '65%', height: '82%' },
    { day: 'SAT', pct: '40%', height: '60%' }
  ]);
  const [totalCollected, setTotalCollected] = useState(428500.00);

  const handleFilterChange = (year) => {
    setAcademicYear(year);
    // Mock variation in stats when year changes
    if (year === '2024-2025') {
      setDateRange('Oct 01 - Oct 31, 2026');
      setAttendanceTrendData([
        { day: 'MON', pct: '85%', height: '95%' },
        { day: 'TUE', pct: '89%', height: '98%' },
        { day: 'WED', pct: '79%', height: '90%' },
        { day: 'THU', pct: '92%', height: '100%' },
        { day: 'FRI', pct: '78%', height: '88%' },
        { day: 'SAT', pct: '38%', height: '55%' }
      ]);
      setTotalCollected(495200.00);
    } else {
      setDateRange('Oct 01 - Oct 31, 2023');
      setAttendanceTrendData([
        { day: 'MON', pct: '70%', height: '90%' },
        { day: 'TUE', pct: '85%', height: '95%' },
        { day: 'WED', pct: '75%', height: '88%' },
        { day: 'THU', pct: '90%', height: '98%' },
        { day: 'FRI', pct: '65%', height: '82%' },
        { day: 'SAT', pct: '40%', height: '60%' }
      ]);
      setTotalCollected(428500.00);
    }
  };

  const handleExport = (format) => {
    alert(`Generating and downloading full ERP ${format} analytical summary...`);
  };

  return (
    <div className="max-w-max-container mx-auto w-full space-y-lg">
      {/* Global Filter Bar */}
      <section className="flex flex-wrap items-center justify-between gap-md bg-surface-container-lowest p-md rounded-xl shadow-sm border border-outline-variant/20">
        <div className="flex items-center gap-md">
          <div className="flex flex-col">
            <label className="font-label-caps text-[10px] text-secondary/60 mb-1 font-bold">Academic Year</label>
            <select 
              value={academicYear}
              onChange={(e) => handleFilterChange(e.target.value)}
              className="bg-surface-container-low border-none rounded-lg text-body-sm font-semibold text-primary focus:ring-2 focus:ring-primary/20 cursor-pointer outline-none px-2.5 py-1.5"
            >
              <option value="2023-2024">2023-2024</option>
              <option value="2024-2025">2024-2025</option>
            </select>
          </div>
          <div className="flex flex-col">
            <label className="font-label-caps text-[10px] text-secondary/60 mb-1 font-bold">Date Range</label>
            <div className="flex items-center gap-xs bg-surface-container-low px-sm py-[7px] rounded-lg border-none">
              <span className="material-symbols-outlined text-sm text-secondary">calendar_today</span>
              <span className="text-body-sm font-semibold text-primary">{dateRange}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-sm">
          <button 
            onClick={() => alert('Opening advanced filters options...')}
            className="flex items-center gap-xs px-md py-2 bg-surface-container-highest text-primary font-bold rounded-lg hover:bg-primary-fixed transition-colors"
          >
            <span className="material-symbols-outlined">filter_list</span> Advanced Filters
          </button>
          <div className="h-10 w-[1px] bg-outline-variant/30"></div>
          <button 
            onClick={() => handleExport('PDF')}
            className="flex items-center gap-xs px-md py-2 bg-primary text-on-primary font-bold rounded-lg hover:opacity-90 transition-all active:scale-95 shadow-sm"
          >
            <span className="material-symbols-outlined">download</span> Export Summary
          </button>
        </div>
      </section>

      {/* Main Dashboard Grid */}
      <div className="bento-grid">
        {/* KPI Card 1: Attendance Trends */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/20 relative overflow-hidden group">
          <div className="flex items-start justify-between mb-xl">
            <div>
              <h3 className="font-title-sm text-title-sm text-on-background flex items-center gap-sm font-bold">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                Attendance Trends
              </h3>
              <p className="text-body-sm text-secondary mt-1">Average daily attendance rate vs target (95%)</p>
            </div>
            <div className="flex gap-sm">
              <button 
                onClick={() => handleExport('PDF')}
                className="p-2 rounded-lg hover:bg-surface-container-low border border-outline-variant/30 text-secondary transition-colors flex items-center justify-center" 
                title="Export PDF"
              >
                <span className="material-symbols-outlined text-[20px]">picture_as_pdf</span>
              </button>
              <button 
                onClick={() => handleExport('Excel')}
                className="p-2 rounded-lg hover:bg-surface-container-low border border-outline-variant/30 text-secondary transition-colors flex items-center justify-center" 
                title="Export Excel"
              >
                <span className="material-symbols-outlined text-[20px]">table_view</span>
              </button>
            </div>
          </div>
          {/* Visual Chart */}
          <div className="h-64 w-full flex items-end gap-md px-md pb-md relative border-b border-outline-variant/20">
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none pb-md opacity-20">
              <div className="border-t border-dashed border-secondary w-full"></div>
              <div className="border-t border-dashed border-secondary w-full"></div>
              <div className="border-t border-dashed border-secondary w-full"></div>
              <div className="border-t border-dashed border-secondary w-full"></div>
            </div>
            {attendanceTrendData.map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-sm h-full justify-end">
                <div className="w-full bg-primary-container/20 rounded-t-lg relative h-[85%] flex flex-col justify-end">
                  <div className="bg-primary/40 w-full rounded-t-lg group-hover:bg-primary/60 transition-all cursor-pointer" style={{ height: bar.height }}></div>
                </div>
                <span className="font-label-caps text-[10px] text-secondary font-bold">{bar.day}</span>
              </div>
            ))}
          </div>
          <div className="mt-md flex items-center justify-between">
            <div className="flex gap-lg">
              <div className="flex items-center gap-xs">
                <div className="w-2 h-2 rounded-full bg-primary/40"></div>
                <span className="text-[11px] text-secondary font-medium">Present</span>
              </div>
              <div className="flex items-center gap-xs">
                <div className="w-2 h-2 rounded-full bg-primary-container/20"></div>
                <span className="text-[11px] text-secondary font-medium">Late Arrival</span>
              </div>
            </div>
            <div className="flex items-center gap-sm">
              <span className="text-display-lg font-display-lg text-primary leading-none font-bold">
                {academicYear === '2024-2025' ? '88.6%' : '92.4%'}
              </span>
              <div className="flex items-center text-error bg-error-container px-sm py-[2px] rounded-full text-[10px] font-bold">
                <span className="material-symbols-outlined text-[14px]">arrow_downward</span> 2.1%
              </div>
            </div>
          </div>
        </div>

        {/* KPI Card 2: Fee Collection Status */}
        <div className="col-span-12 lg:col-span-4 bg-inverse-surface p-lg rounded-xl shadow-sm relative overflow-hidden text-surface-container-lowest">
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start mb-lg">
              <h3 className="font-title-sm text-title-sm flex items-center gap-sm font-bold">
                <span className="material-symbols-outlined text-primary-fixed" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
                Fee Collection
              </h3>
              <button className="text-surface-container-lowest/80 hover:text-white transition-colors">
                <span className="material-symbols-outlined">more_vert</span>
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center py-md">
              <p className="text-body-sm text-secondary-fixed-dim uppercase tracking-widest font-bold font-label-caps">Total Collected (MTD)</p>
              <h4 className="text-display-lg font-display-lg mt-xs font-bold">${totalCollected.toLocaleString()}</h4>
              <div className="mt-xl space-y-md">
                <div>
                  <div className="flex justify-between text-xs mb-xs">
                    <span className="text-secondary-fixed-dim">Target Reach</span>
                    <span className="font-bold">78%</span>
                  </div>
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-fixed rounded-full w-[78%]"></div>
                  </div>
                </div>
                <div className="flex justify-between p-sm rounded-lg bg-white/5 border border-white/10">
                  <span className="text-xs text-secondary-fixed-dim">Remaining Dues</span>
                  <span className="text-xs font-bold text-error-container">$121,500.00</span>
                </div>
              </div>
            </div>
            <div className="mt-6 pt-lg flex gap-sm border-t border-white/10">
              <button onClick={() => handleExport('Finance')} className="flex-1 py-2.5 bg-primary-fixed text-on-primary-fixed rounded-lg font-bold text-sm hover:brightness-110 transition-all flex items-center justify-center gap-xs">
                <span className="material-symbols-outlined text-[18px]">receipt_long</span> Report
              </button>
              <button onClick={() => alert('Summary link copied to clipboard.')} className="p-2.5 bg-white/10 text-white rounded-lg hover:bg-white/20 transition-all flex items-center justify-center">
                <span className="material-symbols-outlined text-[18px]">share</span>
              </button>
            </div>
          </div>
        </div>

        {/* KPI Card 3: Admission Funnel */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/20 flex flex-col">
          <h3 className="font-title-sm text-title-sm text-on-background flex items-center gap-sm mb-lg font-bold">
            <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
            Admission Funnel
          </h3>
          <div className="flex-1 space-y-sm">
            <div className="flex items-center justify-between p-md bg-surface-container-low rounded-lg group hover:bg-primary/5 transition-colors cursor-default">
              <div className="flex items-center gap-md">
                <div className="w-8 h-8 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-xs">1</div>
                <div>
                  <p className="text-xs font-bold text-on-background">Inquiries</p>
                  <p className="text-[10px] text-secondary">Website &amp; Walk-ins</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-primary font-bold">2,450</p>
                <p className="text-[10px] text-secondary">Total Leads</p>
              </div>
            </div>
            <div className="flex justify-center py-xs opacity-50"><span className="material-symbols-outlined text-secondary">arrow_downward</span></div>
            <div className="flex items-center justify-between p-md bg-surface-container-low rounded-lg group hover:bg-primary/5 transition-colors cursor-default">
              <div className="flex items-center gap-md">
                <div className="w-8 h-8 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold text-xs">2</div>
                <div>
                  <p className="text-xs font-bold text-on-background">Applications</p>
                  <p className="text-[10px] text-secondary">Submitted Forms</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-primary font-bold">1,120</p>
                <p className="text-[10px] text-secondary">45.7% Conversion</p>
              </div>
            </div>
            <div className="flex justify-center py-xs opacity-50"><span className="material-symbols-outlined text-secondary">arrow_downward</span></div>
            <div className="flex items-center justify-between p-md bg-primary/10 border border-primary/20 rounded-lg group cursor-default">
              <div className="flex items-center gap-md">
                <div className="w-8 h-8 rounded-full bg-primary-fixed text-on-primary-fixed flex items-center justify-center font-bold text-xs">3</div>
                <div>
                  <p className="text-xs font-bold text-on-background">Enrollments</p>
                  <p className="text-[10px] text-secondary">Fees Confirmed</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-primary font-bold">845</p>
                <p className="text-[10px] text-secondary">75.4% Final</p>
              </div>
            </div>
          </div>
        </div>

        {/* KPI Card 4: Academic Performance Table */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/20">
          <div className="flex items-center justify-between mb-lg">
            <h3 className="font-title-sm text-title-sm text-on-background flex items-center gap-sm font-bold">
              <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>grade</span>
              Performance by Grade
            </h3>
            <div className="flex gap-sm items-center">
              <div className="bg-surface-container-low p-xs rounded-lg flex border border-outline-variant/30">
                <button className="px-md py-1 bg-white shadow-sm rounded-md text-xs font-bold text-primary">Mid-Term</button>
                <button className="px-md py-1 text-xs font-medium text-secondary">Finals</button>
              </div>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-outline-variant/30 text-label-caps text-[10px] text-secondary uppercase tracking-wider font-bold">
                  <th className="py-md px-sm">Grade Level</th>
                  <th className="py-md px-sm">Subject Avg</th>
                  <th className="py-md px-sm">Passing %</th>
                  <th className="py-md px-sm">Trend</th>
                  <th className="py-md px-sm text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-body-sm text-on-surface font-semibold">
                {[
                  { grade: 'Grade 12 - Science', avg: '84.2%', pass: '96%', color: 'w-[96%]', trend: '4.5%', dir: 'up', sign: 'text-primary' },
                  { grade: 'Grade 11 - Arts', avg: '78.5%', pass: '91%', color: 'w-[91%]', trend: '0.2%', dir: 'neutral', sign: 'text-secondary' },
                  { grade: 'Grade 10 - Commerce', avg: '72.1%', pass: '84%', color: 'w-[84%]', trend: '3.1%', dir: 'down', sign: 'text-error' },
                  { grade: 'Grade 9 - Core', avg: '81.0%', pass: '94%', color: 'w-[94%]', trend: '1.8%', dir: 'up', sign: 'text-primary' }
                ].map((row, i) => (
                  <tr key={i} className="border-b border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors group">
                    <td className="py-md px-sm font-bold text-on-surface">{row.grade}</td>
                    <td className="py-md px-sm text-primary font-bold">{row.avg}</td>
                    <td className="py-md px-sm">
                      <div className="flex items-center gap-sm">
                        <span className="font-medium">{row.pass}</span>
                        <div className="w-16 h-1.5 bg-surface-container-high rounded-full overflow-hidden">
                          <div className={`h-full bg-primary ${row.color}`}></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-md px-sm">
                      <span className={`${row.sign} flex items-center gap-xs font-bold text-xs`}>
                        <span className="material-symbols-outlined text-[14px]">
                          {row.dir === 'up' ? 'trending_up' : (row.dir === 'down' ? 'trending_down' : 'horizontal_rule')}
                        </span> 
                        {row.trend}
                      </span>
                    </td>
                    <td className="py-md px-sm text-right">
                      <button 
                        onClick={() => alert(`Opening record metrics for ${row.grade}`)}
                        className="text-secondary hover:text-primary p-xs rounded-md border border-transparent hover:border-outline-variant/30 flex items-center justify-center ml-auto"
                      >
                        <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Efficiency Heatmap */}
        <div className="col-span-12 bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant/20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-md mb-xl">
            <div>
              <h3 className="font-title-sm text-title-sm text-on-background flex items-center gap-sm font-bold">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>view_cozy</span>
                Departmental Efficiency Heatmap
              </h3>
              <p className="text-body-sm text-secondary">Analyzing resource utilization and output across 12 departments</p>
            </div>
            <div className="flex items-center gap-sm">
              <div className="flex items-center gap-xs font-semibold">
                <span className="text-[10px] text-secondary uppercase font-bold tracking-wider font-label-caps">Low</span>
                <div className="flex gap-[2px]">
                  <div className="w-3 h-3 rounded-[2px] bg-primary/10"></div>
                  <div className="w-3 h-3 rounded-[2px] bg-primary/30"></div>
                  <div className="w-3 h-3 rounded-[2px] bg-primary/60"></div>
                  <div className="w-3 h-3 rounded-[2px] bg-primary"></div>
                </div>
                <span className="text-[10px] text-secondary uppercase font-bold tracking-wider font-label-caps">Peak</span>
              </div>
              <div className="h-8 w-[1px] bg-outline-variant mx-2"></div>
              <button 
                onClick={() => alert('Dynamic departmental analysis refreshed.')}
                className="px-3 py-1.5 rounded-lg border border-outline-variant/30 text-xs font-bold text-secondary hover:bg-surface-container-low transition-colors"
              >
                Generate Dynamic View
              </button>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-sm font-label-caps">
            {[
              { label: 'Science', val: '62%', bg: 'bg-primary/10 text-primary' },
              { label: 'Maths', val: '88%', bg: 'bg-primary/60 text-white' },
              { label: 'History', val: '74%', bg: 'bg-primary/30 text-primary' },
              { label: 'ICT', val: '96%', bg: 'bg-primary/90 text-white' },
              { label: 'Arts', val: '48%', bg: 'bg-primary/10 text-primary' },
              { label: 'Physics', val: '71%', bg: 'bg-primary/30 text-primary' },
              { label: 'Library', val: '92%', bg: 'bg-primary text-white shadow' },
              { label: 'Hostel', val: '84%', bg: 'bg-primary/60 text-white' },
              { label: 'Transport', val: '55%', bg: 'bg-primary/10 text-primary' },
              { label: 'Health', val: '69%', bg: 'bg-primary/30 text-primary' },
              { label: 'Finance', val: '98%', bg: 'bg-primary/90 text-white' },
              { label: 'Sports', val: '42%', bg: 'bg-primary/10 text-primary' }
            ].map((d, idx) => (
              <div key={idx} className={`p-md rounded-lg border border-primary/10 flex flex-col justify-between h-24 shadow-sm hover:scale-[1.03] transition-all cursor-pointer ${d.bg}`}>
                <span className="text-[10px] font-bold uppercase tracking-wider">{d.label}</span>
                <span className="text-title-sm font-bold">{d.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky FAB for Quick Actions */}
      <div className="fixed bottom-lg right-lg flex flex-col gap-sm z-50">
        <button 
          onClick={() => {
            const reportName = prompt('Enter name of report to generate (e.g. Q2 Expenditure Roster):');
            if (reportName) alert(`Custom Report "${reportName}" created and added to export queue.`);
          }}
          className="w-14 h-14 bg-primary-fixed text-on-primary-fixed rounded-full shadow-lg flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group relative"
        >
          <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>add_chart</span>
        </button>
      </div>

      {/* Contextual Data Summary Footer */}
      <footer className="bg-surface-container border-t border-outline-variant/30 py-md flex flex-col sm:flex-row items-center justify-between text-xs text-secondary gap-md">
        <div className="flex flex-col sm:flex-row items-center gap-md sm:gap-xl">
          <span>Last updated: <strong>Today, 10:45 AM</strong></span>
          <span className="flex items-center gap-xs font-semibold text-primary">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            Live Data Sync Active
          </span>
        </div>
        <div className="flex items-center gap-md font-bold">
          <button onClick={() => alert('Opening analytics configuration guide...')} className="hover:text-primary transition-colors">Analytics Guide</button>
          <button onClick={() => alert('Checking API sync gateways...')} className="hover:text-primary transition-colors">API Status</button>
          <button onClick={() => alert('Downloading system event logs...')} className="hover:text-primary transition-colors">Export Logs</button>
        </div>
      </footer>
    </div>
  );
}
