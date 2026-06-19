import React from 'react';

export default function AdminDashboard() {
  return (
    <div className="space-y-lg max-w-max-container mx-auto">
      {/* KPI Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-md">
        {/* Total Students */}
        <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-primary-container/10 rounded-lg text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
            </div>
            <span className="text-xs font-bold text-primary">+2.4%</span>
          </div>
          <p className="font-label-caps text-label-caps text-secondary mb-1">Total Students</p>
          <h3 className="font-display-lg text-[24px] text-on-surface font-bold">2,482</h3>
        </div>

        {/* Today's Attendance */}
        <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-primary-container/10 rounded-lg text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_today</span>
            </div>
            <span className="text-xs font-bold text-error">-0.5%</span>
          </div>
          <p className="font-label-caps text-label-caps text-secondary mb-1">Today's Attendance</p>
          <h3 className="font-display-lg text-[24px] text-on-surface font-bold">94.8%</h3>
        </div>

        {/* Pending Admissions */}
        <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-primary-container/10 rounded-lg text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>how_to_reg</span>
            </div>
            <div className="flex space-x-1">
              <span className="w-2 h-2 rounded-full bg-error animate-pulse"></span>
            </div>
          </div>
          <p className="font-label-caps text-label-caps text-secondary mb-1">Pending Admins</p>
          <h3 className="font-display-lg text-[24px] text-on-surface font-bold">42</h3>
        </div>

        {/* Fee Collection */}
        <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-primary-container/10 rounded-lg text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
            </div>
            <span className="text-xs font-bold text-primary">82%</span>
          </div>
          <p className="font-label-caps text-label-caps text-secondary mb-1">Fee Status</p>
          <h3 className="font-display-lg text-[24px] text-on-surface font-bold">$142.5k</h3>
        </div>

        {/* Active Buses */}
        <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-primary-container/10 rounded-lg text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>directions_bus</span>
            </div>
            <span className="text-xs font-bold text-secondary">On-route</span>
          </div>
          <p className="font-label-caps text-label-caps text-secondary mb-1">Active Buses</p>
          <h3 className="font-display-lg text-[24px] text-on-surface font-bold">18 / 20</h3>
        </div>

        {/* Visitors */}
        <div className="bg-surface-container-lowest p-md rounded-xl shadow-sm border border-outline-variant hover:shadow-md transition-shadow">
          <div className="flex items-start justify-between mb-2">
            <div className="p-2 bg-primary-container/10 rounded-lg text-primary">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>face</span>
            </div>
            <span className="text-xs font-bold text-secondary">Logged</span>
          </div>
          <p className="font-label-caps text-label-caps text-secondary mb-1">Visitors Today</p>
          <h3 className="font-display-lg text-[24px] text-on-surface font-bold">14</h3>
        </div>
      </section>

      {/* Main Layout: Bento Style */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Attendance Trend (Left - Large) */}
        <div className="col-span-12 lg:col-span-8 space-y-lg">
          <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant">
            <div className="flex justify-between items-center mb-xl">
              <div>
                <h4 className="font-title-sm text-title-sm text-on-surface font-bold">Attendance Trends</h4>
                <p className="text-body-sm text-secondary">Weekly attendance overview for current semester</p>
              </div>
              <select className="bg-surface-container-low border-none rounded-lg text-body-sm px-4 py-2 focus:ring-primary outline-none">
                <option>Last 7 Days</option>
                <option>Last 30 Days</option>
              </select>
            </div>
            <div className="h-[300px] flex items-end space-x-4 px-2">
              {[
                { day: 'Mon', height: '92%' },
                { day: 'Tue', height: '95%' },
                { day: 'Wed', height: '88%' },
                { day: 'Thu', height: '94%' },
                { day: 'Fri', height: '91%' },
                { day: 'Sat', height: '40%' }
              ].map((bar, i) => (
                <div key={i} className="flex-1 flex flex-col items-center group">
                  <div className="w-full bg-primary-fixed/20 rounded-t-lg relative flex items-end h-[85%]">
                    <div className="w-full bg-primary rounded-t-lg transition-all" style={{ height: bar.height }}></div>
                  </div>
                  <span className="text-[10px] text-secondary mt-2">{bar.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Campus Activity Feed (RFID Log) */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden">
            <div className="p-lg border-b border-outline-variant flex justify-between items-center">
              <h4 className="font-title-sm text-title-sm text-on-surface font-bold">Campus Activity Feed</h4>
              <button className="text-primary text-body-sm font-semibold hover:underline">View All Log</button>
            </div>
            <div className="divide-y divide-outline-variant">
              <div className="p-md flex items-center hover:bg-surface-container-low transition-colors">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center mr-md">
                  <span className="material-symbols-outlined text-on-secondary-container">login</span>
                </div>
                <div className="flex-1">
                  <p className="font-body-md text-on-surface">
                    <span className="font-semibold">Ethan James</span> (Student - Grade 10) checked in at <span className="font-semibold text-primary">Main Gate</span>
                  </p>
                  <p className="text-xs text-secondary">2 minutes ago</p>
                </div>
                <div className="px-3 py-1 bg-primary/10 text-primary text-xs rounded-full font-bold">ENTRY</div>
              </div>
              <div className="p-md flex items-center hover:bg-surface-container-low transition-colors">
                <div className="w-10 h-10 rounded-full bg-error-container flex items-center justify-center mr-md">
                  <span className="material-symbols-outlined text-error">logout</span>
                </div>
                <div className="flex-1">
                  <p className="font-body-md text-on-surface">
                    <span className="font-semibold">B-04 Transport</span> exited from <span className="font-semibold text-primary">Service Gate</span>
                  </p>
                  <p className="text-xs text-secondary">5 minutes ago</p>
                </div>
                <div className="px-3 py-1 bg-secondary/10 text-secondary text-xs rounded-full font-bold">BUS EXIT</div>
              </div>
              <div className="p-md flex items-center hover:bg-surface-container-low transition-colors">
                <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center mr-md">
                  <span className="material-symbols-outlined text-on-secondary-container">person</span>
                </div>
                <div className="flex-1">
                  <p className="font-body-md text-on-surface">
                    <span className="font-semibold">Mr. Samuel Vance</span> (Guest) arrived for <span className="font-semibold">Admissions Inquiry</span>
                  </p>
                  <p className="text-xs text-secondary">12 minutes ago</p>
                </div>
                <div className="px-3 py-1 bg-tertiary-container/10 text-tertiary text-xs rounded-full font-bold">VISITOR</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (Charts & Events) */}
        <div className="col-span-12 lg:col-span-4 space-y-lg">
          {/* Fee Collection Status */}
          <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant">
            <h4 className="font-title-sm text-title-sm text-on-surface mb-md font-bold">Fee Collection Status</h4>
            <div className="space-y-md">
              <div>
                <div className="flex justify-between text-body-sm mb-1">
                  <span className="text-secondary">Tuition Fees</span>
                  <span className="font-semibold">88%</span>
                </div>
                <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                  <div className="h-full bg-primary rounded-full" style={{ width: '88%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-body-sm mb-1">
                  <span className="text-secondary">Transport Fees</span>
                  <span className="font-semibold">65%</span>
                </div>
                <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                  <div className="h-full bg-secondary rounded-full" style={{ width: '65%' }}></div>
                </div>
              </div>
              <div>
                <div className="flex justify-between text-body-sm mb-1">
                  <span className="text-secondary">Hostel Fees</span>
                  <span className="font-semibold">92%</span>
                </div>
                <div className="h-2 w-full bg-surface-container-low rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary-container rounded-full" style={{ width: '92%' }}></div>
                </div>
              </div>
            </div>
            <button className="w-full mt-xl py-2.5 border border-primary text-primary font-label-caps text-label-caps rounded-lg hover:bg-primary/5 transition-colors">
              Download Report
            </button>
          </div>

          {/* Upcoming Events Panel */}
          <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant">
            <div className="flex items-center justify-between mb-lg">
              <h4 className="font-title-sm text-title-sm text-on-surface font-bold">Upcoming Events</h4>
              <span className="text-xs bg-error-container text-error px-2 py-0.5 rounded font-bold">LIVE</span>
            </div>
            <div className="space-y-lg">
              <div className="flex items-start space-x-md">
                <div className="flex-shrink-0 w-12 text-center bg-surface-container-low rounded-lg p-1">
                  <p className="text-[10px] text-secondary font-bold uppercase">Oct</p>
                  <p className="text-lg font-bold text-on-surface">14</p>
                </div>
                <div className="flex-1">
                  <p className="text-body-md font-semibold text-on-surface">Parent-Teacher Meet</p>
                  <p className="text-xs text-secondary">09:00 AM - 01:00 PM • Auditorium</p>
                </div>
              </div>
              <div className="flex items-start space-x-md">
                <div className="flex-shrink-0 w-12 text-center bg-surface-container-low rounded-lg p-1">
                  <p className="text-[10px] text-secondary font-bold uppercase">Oct</p>
                  <p className="text-lg font-bold text-on-surface">18</p>
                </div>
                <div className="flex-1">
                  <p className="text-body-md font-semibold text-on-surface">Inter-School Sports Gala</p>
                  <p className="text-xs text-secondary">All Day • Main Field</p>
                </div>
              </div>
              <div className="flex items-start space-x-md">
                <div className="flex-shrink-0 w-12 text-center bg-surface-container-low rounded-lg p-1">
                  <p className="text-[10px] text-secondary font-bold uppercase">Oct</p>
                  <p className="text-lg font-bold text-on-surface">22</p>
                </div>
                <div className="flex-1">
                  <p className="text-body-md font-semibold text-on-surface">Staff Training Session</p>
                  <p className="text-xs text-secondary">03:30 PM • Conference Hall B</p>
                </div>
              </div>
            </div>
            <div className="mt-lg pt-lg border-t border-outline-variant">
              <div className="bg-primary p-4 rounded-xl relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <h5 className="text-white font-semibold text-body-md relative z-10">Winter Enrollment Open</h5>
                <p className="text-primary-fixed text-xs relative z-10">Application deadline in 12 days</p>
                <span className="material-symbols-outlined absolute -right-2 -bottom-2 text-white/20 text-6xl">campaign</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
