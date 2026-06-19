import React, { useState } from 'react';

export default function Academics() {
  const [selectedGrade, setSelectedGrade] = useState('Grade 10-A');
  const [studentId, setStudentId] = useState('STU-2024-089');
  const [marks, setMarks] = useState('');
  const [gradeStatus, setGradeStatus] = useState('');

  const handleGradeSubmit = (e) => {
    e.preventDefault();
    if (!marks) return;
    setGradeStatus('submitting');
    setTimeout(() => {
      setGradeStatus('success');
      setMarks('');
      setTimeout(() => setGradeStatus(''), 3000);
    }, 1200);
  };

  return (
    <div className="space-y-lg max-w-max-container w-full mx-auto">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-label-caps font-label-caps text-secondary">
        <span>DASHBOARD</span>
        <span className="material-symbols-outlined text-[14px] mx-2">chevron_right</span>
        <span className="text-primary font-bold">ACADEMICS MODULE</span>
      </nav>

      {/* Layout Grid */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Timetable & Gradebook (Left) */}
        <section className="col-span-12 lg:col-span-9 flex flex-col gap-lg">
          {/* Timetable Builder */}
          <div className="glass-card rounded-xl p-lg shadow-sm bg-surface-container-lowest">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-md mb-lg">
              <div>
                <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Class Schedule Builder</h3>
                <p className="text-body-sm font-body-sm text-secondary">Interactive scheduling view for student weekly timetables</p>
              </div>
              <div className="flex gap-sm">
                <select 
                  value={selectedGrade}
                  onChange={(e) => setSelectedGrade(e.target.value)}
                  className="bg-surface-container-low border-none rounded-lg text-body-sm px-4 py-2 outline-none focus:ring-2 focus:ring-primary/20"
                >
                  <option>Grade 10-A</option>
                  <option>Grade 10-B</option>
                  <option>Grade 11-Science</option>
                </select>
                <button 
                  onClick={() => alert('Draft saved successfully!')}
                  className="flex items-center gap-xs bg-primary text-on-primary px-4 py-2 rounded-lg font-label-caps text-label-caps hover:bg-primary-container transition-colors"
                >
                  <span className="material-symbols-outlined text-[18px]">save</span> SAVE DRAFT
                </button>
              </div>
            </div>

            {/* Timetable Grid */}
            <div className="overflow-x-auto rounded-lg border border-outline-variant/30">
              <table className="w-full border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-surface-container-highest/50">
                    <th className="p-4 text-left border-r border-outline-variant/30 text-label-caps font-label-caps text-secondary w-24">TIME</th>
                    <th className="p-4 text-center text-label-caps font-label-caps text-secondary">MON</th>
                    <th className="p-4 text-center text-label-caps font-label-caps text-secondary">TUE</th>
                    <th className="p-4 text-center text-label-caps font-label-caps text-secondary">WED</th>
                    <th className="p-4 text-center text-label-caps font-label-caps text-secondary">THU</th>
                    <th className="p-4 text-center text-label-caps font-label-caps text-secondary">FRI</th>
                  </tr>
                </thead>
                <tbody>
                  {/* Slot 1 */}
                  <tr className="border-t border-outline-variant/30">
                    <td className="p-4 font-data-tabular text-data-tabular text-secondary border-r border-outline-variant/30 text-center">08:00 AM</td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-primary-container/20 p-3 rounded-lg border-l-4 border-primary">
                        <p className="font-label-caps text-[11px] text-primary font-bold">MATHEMATICS</p>
                        <p className="text-[10px] text-secondary">Room 402 • Prof. Miller</p>
                      </div>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-secondary-container/20 p-3 rounded-lg border-l-4 border-secondary">
                        <p className="font-label-caps text-[11px] text-secondary font-bold">ENGLISH LIT</p>
                        <p className="text-[10px] text-secondary">Room 101 • Dr. Watson</p>
                      </div>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-primary-container/20 p-3 rounded-lg border-l-4 border-primary">
                        <p className="font-label-caps text-[11px] text-primary font-bold">MATHEMATICS</p>
                        <p className="text-[10px] text-secondary">Room 402 • Prof. Miller</p>
                      </div>
                    </td>
                    <td className="p-2 timetable-cell">
                      <button className="w-full border-2 border-dashed border-outline-variant/50 rounded-lg h-16 flex items-center justify-center group cursor-pointer hover:bg-surface-container-low hover:border-primary transition-colors">
                        <span className="material-symbols-outlined text-outline group-hover:text-primary">add_circle</span>
                      </button>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-tertiary-container/10 p-3 rounded-lg border-l-4 border-tertiary">
                        <p className="font-label-caps text-[11px] text-tertiary font-bold">PHYSICS LAB</p>
                        <p className="text-[10px] text-secondary">Lab B • Mr. Higgs</p>
                      </div>
                    </td>
                  </tr>
                  {/* Slot 2 */}
                  <tr className="border-t border-outline-variant/30">
                    <td className="p-4 font-data-tabular text-data-tabular text-secondary border-r border-outline-variant/30 text-center">09:30 AM</td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-secondary-container/20 p-3 rounded-lg border-l-4 border-secondary">
                        <p className="font-label-caps text-[11px] text-secondary font-bold">HISTORY</p>
                        <p className="text-[10px] text-secondary">Room 305 • Ms. Davis</p>
                      </div>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-primary-container/20 p-3 rounded-lg border-l-4 border-primary">
                        <p className="font-label-caps text-[11px] text-primary font-bold">CHEMISTRY</p>
                        <p className="text-[10px] text-secondary">Room 410 • Dr. White</p>
                      </div>
                    </td>
                    <td className="p-2 timetable-cell">
                      <button className="w-full border-2 border-dashed border-outline-variant/50 rounded-lg h-16 flex items-center justify-center group cursor-pointer hover:bg-surface-container-low hover:border-primary transition-colors">
                        <span className="material-symbols-outlined text-outline group-hover:text-primary">add_circle</span>
                      </button>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-secondary-container/20 p-3 rounded-lg border-l-4 border-secondary">
                        <p className="font-label-caps text-[11px] text-secondary font-bold">FRENCH</p>
                        <p className="text-[10px] text-secondary">Room 102 • M. Dubois</p>
                      </div>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-primary-container/20 p-3 rounded-lg border-l-4 border-primary">
                        <p className="font-label-caps text-[11px] text-primary font-bold">MATHEMATICS</p>
                        <p className="text-[10px] text-secondary">Room 402 • Prof. Miller</p>
                      </div>
                    </td>
                  </tr>
                  {/* Slot 3 (Lunch/Break) */}
                  <tr className="bg-surface-container-low/30 border-t border-outline-variant/30">
                    <td className="p-2 font-data-tabular text-data-tabular text-secondary text-center italic" colSpan="6">
                      <span className="flex items-center justify-center gap-xs">
                        <span className="material-symbols-outlined text-[18px]">restaurant</span>
                        LUNCH BREAK (11:00 AM - 12:00 PM)
                      </span>
                    </td>
                  </tr>
                  {/* Slot 4 */}
                  <tr className="border-t border-outline-variant/30">
                    <td className="p-4 font-data-tabular text-data-tabular text-secondary border-r border-outline-variant/30 text-center">12:00 PM</td>
                    <td className="p-2 timetable-cell">
                      <button className="w-full border-2 border-dashed border-outline-variant/50 rounded-lg h-16 flex items-center justify-center group cursor-pointer hover:bg-surface-container-low hover:border-primary transition-colors">
                        <span className="material-symbols-outlined text-outline group-hover:text-primary">add_circle</span>
                      </button>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-tertiary-container/10 p-3 rounded-lg border-l-4 border-tertiary">
                        <p className="font-label-caps text-[11px] text-tertiary font-bold">PHYSICAL ED</p>
                        <p className="text-[10px] text-secondary">Main Gym • Coach Sam</p>
                      </div>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-secondary-container/20 p-3 rounded-lg border-l-4 border-secondary">
                        <p className="font-label-caps text-[11px] text-secondary font-bold">ECONOMICS</p>
                        <p className="text-[10px] text-secondary">Room 201 • Mr. Smith</p>
                      </div>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-primary-container/20 p-3 rounded-lg border-l-4 border-primary">
                        <p className="font-label-caps text-[11px] text-primary font-bold">BIOLOGY</p>
                        <p className="text-[10px] text-secondary">Lab A • Dr. Grey</p>
                      </div>
                    </td>
                    <td className="p-2 timetable-cell">
                      <div className="bg-secondary-container/20 p-3 rounded-lg border-l-4 border-secondary">
                        <p className="font-label-caps text-[11px] text-secondary font-bold">CREATIVE ARTS</p>
                        <p className="text-[10px] text-secondary">Studio 3 • Ms. Artie</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Gradebook entry */}
          <div className="glass-card rounded-xl p-lg shadow-sm bg-surface-container-lowest">
            <div className="flex justify-between items-center mb-md">
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Gradebook Quick Entry</h3>
              <div className="flex gap-sm items-center">
                <span className="bg-primary-container/10 text-primary font-label-caps text-[11px] px-3 py-1 rounded-full font-bold">Unit Test - II</span>
                <span className="text-body-sm text-secondary">Subject: Physics</span>
              </div>
            </div>
            <form onSubmit={handleGradeSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-md mb-lg">
              <div className="col-span-1">
                <label className="text-label-caps font-label-caps text-secondary block mb-2">STUDENT ID</label>
                <input 
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-2.5 text-body-sm font-data-tabular outline-none" 
                  type="text" 
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                />
              </div>
              <div className="col-span-1">
                <label className="text-label-caps font-label-caps text-secondary block mb-2">MARKS OBTAINED</label>
                <input 
                  className="w-full bg-surface-container-low border border-outline-variant rounded-lg p-2.5 text-body-sm font-data-tabular outline-none" 
                  placeholder="00" 
                  type="number"
                  required
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                />
              </div>
              <div className="col-span-1">
                <label className="text-label-caps font-label-caps text-secondary block mb-2">TOTAL MARKS</label>
                <input 
                  className="w-full bg-surface-container-low/60 border border-outline-variant rounded-lg p-2.5 text-body-sm text-secondary outline-none" 
                  readOnly 
                  type="number" 
                  value="100"
                />
              </div>
              <div className="col-span-1 flex items-end">
                <button 
                  type="submit"
                  disabled={gradeStatus === 'submitting'}
                  className="w-full bg-primary-container text-on-primary-container py-2.5 rounded-lg font-label-caps text-label-caps flex items-center justify-center gap-xs hover:brightness-110 active:scale-95 transition-all"
                >
                  <span className="material-symbols-outlined text-[18px]">publish</span> 
                  {gradeStatus === 'submitting' ? 'SUBMITTING...' : 'SUBMIT GRADE'}
                </button>
              </div>
            </form>
            
            {gradeStatus === 'success' && (
              <div className="p-3 bg-primary-container/20 text-primary text-body-sm rounded-lg mb-3">
                Grade submitted successfully! Averaged scores updated.
              </div>
            )}

            <div className="flex items-center gap-md p-3 bg-surface-container-low rounded-lg border border-outline-variant/30">
              <span className="material-symbols-outlined text-primary">info</span>
              <p className="text-body-sm text-on-surface">Currently editing for <span className="font-bold">Avery Thompson</span>. Class rank will be updated automatically on submission.</p>
            </div>
          </div>
        </section>

        {/* Exams & KPIs (Right) */}
        <aside className="col-span-12 lg:col-span-3 flex flex-col gap-lg">
          {/* Exam list */}
          <div className="glass-card rounded-xl p-lg shadow-sm bg-surface-container-lowest">
            <div className="flex items-center justify-between mb-lg">
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Upcoming Exams</h3>
              <button className="text-primary material-symbols-outlined">more_vert</button>
            </div>
            <div className="flex flex-col gap-md">
              <div className="flex gap-md p-md hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer group border border-transparent hover:border-outline-variant/30">
                <div className="bg-error-container text-on-error-container w-12 h-12 rounded-lg flex flex-col items-center justify-center">
                  <span className="font-bold text-lg">24</span>
                  <span className="text-[10px] uppercase font-bold">MAY</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-body-sm font-bold text-on-surface group-hover:text-primary">Mid-Term: Advanced Calc</h4>
                  <p className="text-body-sm text-secondary">09:00 AM • Hall C</p>
                </div>
              </div>
              <div className="flex gap-md p-md hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer group border border-transparent hover:border-outline-variant/30">
                <div className="bg-primary-fixed text-on-primary-fixed w-12 h-12 rounded-lg flex flex-col items-center justify-center">
                  <span className="font-bold text-lg">26</span>
                  <span className="text-[10px] uppercase font-bold">MAY</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-body-sm font-bold text-on-surface group-hover:text-primary">Organic Chemistry</h4>
                  <p className="text-body-sm text-secondary">01:30 PM • Main Lab</p>
                </div>
              </div>
              <div className="flex gap-md p-md hover:bg-surface-container-low rounded-lg transition-colors cursor-pointer group border border-transparent hover:border-outline-variant/30">
                <div className="bg-surface-container-highest text-on-surface w-12 h-12 rounded-lg flex flex-col items-center justify-center">
                  <span className="font-bold text-lg">01</span>
                  <span className="text-[10px] uppercase font-bold">JUN</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-body-sm font-bold text-on-surface group-hover:text-primary">World Literature</h4>
                  <p className="text-body-sm text-secondary">10:00 AM • Room 101</p>
                </div>
              </div>
            </div>
            <button className="mt-lg w-full border border-primary text-primary py-2 rounded-lg font-label-caps text-label-caps hover:bg-primary-container/10 transition-all">
              VIEW FULL CALENDAR
            </button>
          </div>

          {/* Performance KPI Cards */}
          <div className="grid grid-cols-1 gap-md">
            <div className="glass-card rounded-xl p-md shadow-sm border-l-4 border-primary bg-surface-container-lowest">
              <p className="text-label-caps font-label-caps text-secondary font-bold">SYLLABUS COMPLETION</p>
              <div className="flex items-end justify-between mt-xs">
                <h4 className="text-display-lg font-display-lg text-primary font-bold">78%</h4>
                <span className="text-primary font-bold text-body-sm flex items-center">
                  <span className="material-symbols-outlined text-[18px]">trending_up</span> +5%
                </span>
              </div>
              <div className="w-full bg-surface-container mt-md h-2 rounded-full overflow-hidden">
                <div className="bg-primary h-full" style={{ width: '78%' }}></div>
              </div>
            </div>
            <div className="glass-card rounded-xl p-md shadow-sm border-l-4 border-secondary bg-surface-container-lowest">
              <p className="text-label-caps font-label-caps text-secondary font-bold">AVG CLASS ATTENDANCE</p>
              <div className="flex items-end justify-between mt-xs">
                <h4 className="text-display-lg font-display-lg text-secondary font-bold">92.4</h4>
                <span className="text-secondary font-bold text-body-sm">Target: 95%</span>
              </div>
            </div>
          </div>

          {/* Curriculum Asset */}
          <div className="relative rounded-xl overflow-hidden h-48 group">
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent z-10"></div>
            <img 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
              alt="Library View" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCd1H9uZ7qFLgJeBg-TRBw3VNsUz81S8q5awig_GeLwY64yDRpdrLeCqlfEHWKt9syEqHKeCh2T_29UY_PZWss5y-M_ylyayGmkhSEFkz4dKIjqUtKo5eDDxneVBGua_RM_FXIN7upErEFLBNYUhnFTyAn1JD9rUXasyqUYEUHbSPui1lT0bg5sftLQtAcoi8yZoGTUSVa8HOtv1qVpnR5Qo5xVhlmRRHfH_RODqxpy7570cNZm-QtU1DZpTBcAyuxQIXf8-PE2PPI"
            />
            <div className="absolute bottom-4 left-4 z-20">
              <p className="text-on-primary font-label-caps text-[10px] mb-1 font-bold">RESOURCE HUB</p>
              <h4 className="text-white font-title-sm text-title-sm font-bold">2024 Curriculum Guide</h4>
              <button className="mt-2 text-on-primary-container bg-primary-container/80 backdrop-blur px-3 py-1 rounded text-[11px] font-bold hover:bg-primary-container transition-colors">
                DOWNLOAD PDF
              </button>
            </div>
          </div>
        </aside>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-lg right-lg w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-50">
        <span className="material-symbols-outlined text-[28px]">add</span>
      </button>
    </div>
  );
}
