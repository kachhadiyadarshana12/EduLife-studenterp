import React, { useState } from 'react';

const initialLogs = [
  { id: 1, date: 'Oct 24, 2026', time: '09:45 AM', symptoms: 'Mild Fever, Headache', detail: 'Temp: 100.2°F', action: 'Administered Acetaminophen, 15min rest.', status: 'Resolved' },
  { id: 2, date: 'Sep 12, 2026', time: '02:15 PM', symptoms: 'Scraped Knee', detail: 'Sports Injury', action: 'Cleaned wound, applied bandage.', status: 'Resolved' },
  { id: 3, date: 'Aug 30, 2026', time: '11:00 AM', symptoms: 'Shortness of breath', detail: 'Allergic Reaction?', action: 'Inhaler use monitored. Parent called.', status: 'Follow-up' }
];

export default function HealthRecords() {
  const [logs, setLogs] = useState(initialLogs);

  const handleAddLog = () => {
    const symptoms = prompt('Enter symptoms (e.g., Stomach ache):');
    if (!symptoms) return;
    const action = prompt('Enter actions taken (e.g., Rest, drank tea):');
    if (!action) return;

    const newLog = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      symptoms: symptoms,
      detail: 'Infirmary Log',
      action: action,
      status: 'Resolved'
    };

    setLogs([newLog, ...logs]);
  };

  return (
    <div className="flex-1 p-lg max-w-max-container mx-auto w-full space-y-lg">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md mb-xl">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold">Health Records</h2>
          <p className="font-body-md text-body-md text-secondary mt-1">Student: <span className="font-bold text-primary">Marcus Vane (ID: EDU-2024-089)</span></p>
        </div>
        <div className="flex gap-md">
          <button 
            onClick={() => alert('PDF statement generated for student health dossier.')}
            className="px-md py-2.5 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-lg hover:bg-surface-container-highest transition-all flex items-center gap-sm outline-none"
          >
            <span className="material-symbols-outlined text-[18px]">download</span> Export PDF
          </button>
          <button 
            onClick={handleAddLog}
            className="px-md py-2.5 bg-primary text-on-primary font-label-caps text-label-caps rounded-lg hover:brightness-110 transition-all flex items-center gap-sm shadow-md active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">add</span> New Infirmary Log
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Left Column: Student Health Profile Card */}
        <div className="col-span-12 lg:col-span-4 space-y-lg">
          {/* Profile Card */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-lg mb-lg">
              <div className="relative">
                <img 
                  className="w-20 h-20 rounded-xl object-cover ring-4 ring-primary-fixed" 
                  alt="Student Avatar" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzSatm2EzA_WJH8dtK9Z13dW57DDbsdQq7UCyPwUvz4gJ9-L7qj_YYtsLUrBlgszB5HwEoq_6JLgIvccpI235HkUhpeLihVyjMU5tLHmjWhvlBEB7MltQ5-QIshE5ZnxlNKNxmrl8x4977xI8BqiQJ8rPEjvNJX7cVWtDhNj2ySYs9sll8rbF4RZtCGppRRUciPYOqCYA5wV76fCD-FYeq1kW7IFWby6BwVXVWpUGKjZxTpBhD23OdmIGi2r_hh23HWHpiE-CEjq4"
                />
                <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-error flex items-center justify-center text-white text-[12px] font-bold ring-2 ring-surface-container-lowest">A+</div>
              </div>
              <div>
                <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Marcus Vane</h3>
                <p className="text-body-sm font-body-sm text-secondary">Grade 10-C</p>
                <div className="mt-2 inline-flex items-center px-2.5 py-0.5 rounded-full bg-error-container text-on-error-container text-[11px] font-bold uppercase tracking-wider font-label-caps">
                  <span className="material-symbols-outlined text-[14px] mr-1" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span> Critical Allergy
                </div>
              </div>
            </div>

            <div className="space-y-md">
              <div className="p-md bg-surface-container-low rounded-lg">
                <p className="font-label-caps text-label-caps text-secondary mb-2 font-bold">Primary Medical Info</p>
                <div className="grid grid-cols-2 gap-md">
                  <div>
                    <p className="text-[11px] text-outline font-semibold">BLOOD TYPE</p>
                    <p className="font-title-sm text-on-surface font-semibold">A Rh Positive</p>
                  </div>
                  <div>
                    <p className="text-[11px] text-outline font-semibold">VACCINATIONS</p>
                    <p className="font-title-sm text-on-surface font-semibold">Up to date</p>
                  </div>
                </div>
              </div>

              <div className="p-md border border-error-container bg-error-container/5 rounded-lg bg-surface-container-lowest">
                <div className="flex justify-between items-start mb-2">
                  <p className="font-label-caps text-label-caps text-error font-bold">Known Allergies</p>
                  <span className="material-symbols-outlined text-error text-[20px]">nutrition</span>
                </div>
                <ul className="space-y-1">
                  <li className="text-body-sm font-semibold flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-error"></div> Peanuts (Anaphylaxis risk)
                  </li>
                  <li className="text-body-sm font-semibold flex items-center gap-2 text-secondary">
                    <div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Penicillin
                  </li>
                </ul>
              </div>

              <div className="p-md bg-surface-container-low rounded-lg bg-surface-container-lowest border border-outline-variant/30">
                <p className="font-label-caps text-label-caps text-secondary mb-3 font-bold">Emergency Contacts</p>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-body-sm font-bold">Sarah Vane (Mother)</p>
                      <p className="text-[12px] text-secondary">+1 (555) 012-3456</p>
                    </div>
                    <a href="tel:+15550123456" className="w-8 h-8 bg-primary rounded-full text-white flex items-center justify-center hover:brightness-115 active:scale-90 transition-all">
                      <span className="material-symbols-outlined text-[16px]">call</span>
                    </a>
                  </div>
                  <div className="flex justify-between items-center border-t border-outline-variant pt-3">
                    <div>
                      <p className="text-body-sm font-bold">Dr. Robert Miller</p>
                      <p className="text-[12px] text-secondary">Family Physician</p>
                    </div>
                    <button onClick={() => alert('Consulting family physician record...')} className="w-8 h-8 bg-surface-container-highest rounded-full text-primary flex items-center justify-center hover:brightness-95 transition-all">
                      <span className="material-symbols-outlined text-[16px]">medical_information</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Visit Frequency Widget */}
          <div className="bg-primary-container rounded-xl p-lg text-on-primary-container">
            <div className="flex justify-between items-center mb-lg">
              <p className="font-label-caps text-label-caps font-bold">Visit Frequency</p>
              <span className="material-symbols-outlined">monitoring</span>
            </div>
            <div className="flex items-end gap-md">
              <span className="text-[48px] font-bold leading-none">{String(logs.length).padStart(2, '0')}</span>
              <div className="pb-1">
                <p className="text-body-sm font-bold">Visits this semester</p>
                <p className="text-[12px] opacity-70">↓ 12% from last term</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Infirmary Visit Log & Data */}
        <div className="col-span-12 lg:col-span-8 space-y-lg">
          {/* Infirmary Visit Log Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 overflow-hidden">
            <div className="p-lg border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low/50">
              <h3 className="font-title-sm text-title-sm font-bold">Infirmary Visit Log</h3>
              <div className="flex gap-sm">
                <button onClick={() => alert('Sorting / Filtering visits')} className="p-2 rounded-lg border border-outline-variant/40 bg-white hover:bg-surface-container-low transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined text-outline">filter_list</span>
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-surface-container-low border-b border-outline-variant/30 text-[11px] font-bold">
                    <th className="px-lg py-4 font-label-caps text-label-caps text-outline">Date &amp; Time</th>
                    <th className="px-lg py-4 font-label-caps text-label-caps text-outline">Symptoms</th>
                    <th className="px-lg py-4 font-label-caps text-label-caps text-outline">Actions Taken</th>
                    <th className="px-lg py-4 font-label-caps text-label-caps text-outline">Status</th>
                    <th className="px-lg py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant/30 font-data-tabular">
                  {logs.map((log) => (
                    <tr key={log.id} className="hover:bg-surface-container-low transition-colors group">
                      <td className="px-lg py-4">
                        <p className="text-on-surface font-semibold">{log.date}</p>
                        <p className="text-[12px] text-secondary">{log.time}</p>
                      </td>
                      <td className="px-lg py-4">
                        <div className="flex flex-col">
                          <span className="text-body-sm font-semibold text-on-surface">{log.symptoms}</span>
                          <span className="text-[12px] text-outline">{log.detail}</span>
                        </div>
                      </td>
                      <td className="px-lg py-4 text-body-sm text-secondary font-medium">
                        {log.action}
                      </td>
                      <td className="px-lg py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          log.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {log.status}
                        </span>
                      </td>
                      <td className="px-lg py-4 text-right">
                        <button 
                          onClick={() => alert(`Details:\nDate: ${log.date}\nSymptoms: ${log.symptoms}\nAction: ${log.action}`)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-primary flex items-center justify-center"
                        >
                          <span className="material-symbols-outlined">visibility</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-md bg-surface-container-low flex justify-center">
              <button onClick={() => alert('Opening health archive...')} className="text-primary font-label-caps text-label-caps hover:underline font-bold">
                View All Historical Logs
              </button>
            </div>
          </div>

          {/* Health Progress / Trends Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            {/* BMI / Growth Chart Mock */}
            <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant/30 shadow-sm">
              <div className="flex justify-between items-center mb-lg">
                <h4 className="font-title-sm text-title-sm font-bold">Vitals History (Temp Peak)</h4>
                <span className="material-symbols-outlined text-outline">show_chart</span>
              </div>
              <div className="h-40 flex items-end gap-2 px-2">
                {[
                  { month: 'Aug', height: '60%', temp: '98.4°F' },
                  { month: 'Sep', height: '75%', temp: '100.2°F' },
                  { month: 'Oct', height: '65%', temp: '98.6°F' },
                  { month: 'Nov', height: '80%', temp: '98.5°F' }
                ].map((vit, idx) => (
                  <div key={idx} className="flex-1 bg-primary-fixed-dim/30 rounded-t-lg relative group h-[80%] flex items-end justify-center">
                    <div className="absolute inset-x-0 bottom-0 bg-primary rounded-t-lg transition-all group-hover:brightness-125" style={{ height: vit.height }}></div>
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">{vit.temp}</div>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 text-[11px] text-outline px-2 uppercase font-bold tracking-widest font-label-caps">
                <span>Aug</span>
                <span>Sep</span>
                <span>Oct</span>
                <span>Nov</span>
              </div>
            </div>

            {/* Special Requirements */}
            <div className="bg-surface-container-lowest rounded-xl p-lg border border-outline-variant/30 shadow-sm">
              <h4 className="font-title-sm text-title-sm mb-lg font-bold">Medical Consents</h4>
              <div className="space-y-md">
                <div className="flex items-center gap-md">
                  <div className="w-10 h-10 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-body-sm font-bold">First Aid Authorization</p>
                    <p className="text-[12px] text-secondary font-medium">Signed by Sarah Vane (Parent)</p>
                  </div>
                </div>
                <div className="flex items-center gap-md">
                  <div className="w-10 h-10 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-body-sm font-bold">Medication Dispensing</p>
                    <p className="text-[12px] text-secondary font-medium">Approved (OTC Meds only)</p>
                  </div>
                </div>
                <div className="flex items-center gap-md">
                  <div className="w-10 h-10 rounded-lg bg-red-50 text-red-600 flex items-center justify-center">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>cancel</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-body-sm font-bold">Vaccination on Premise</p>
                    <p className="text-[12px] text-secondary font-medium text-error font-bold">Denied - External doctor only</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
