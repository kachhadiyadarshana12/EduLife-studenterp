import React, { useState } from 'react';

export default function Transport() {
  const [routeInfo, setRouteInfo] = useState({
    busNo: 'B-04',
    routeName: 'Downtown - Northside Loop',
    driverName: 'Robert Vance',
    driverPhone: '+1 (555) 014-9988',
    status: 'In Transit',
    delay: '5 mins (Traffic)',
    eta: '03:40 PM',
    licensePlate: 'WA-772-ERP',
    capacity: '42 / 50 Students',
  });

  const stops = [
    { name: 'School Campus Main Gate', time: '03:15 PM', status: 'Departed' },
    { name: '4th & Pinecrest St Stop', time: '03:28 PM', status: 'Arrived' },
    { name: 'Grand Avenue Mall Plaza', time: '03:40 PM', status: 'Next Stop' },
    { name: 'Highland Residential Block', time: '03:52 PM', status: 'Scheduled' },
    { name: 'Northside Community Park', time: '04:05 PM', status: 'Scheduled' },
  ];

  return (
    <div className="flex-1 p-lg max-w-max-container mx-auto w-full space-y-lg">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md mb-xl">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-surface font-bold">Transport &amp; Bus Tracking</h2>
          <p className="font-body-md text-body-md text-secondary mt-1">Real-time status of assigned student transport route.</p>
        </div>
        <div className="flex gap-md">
          <button 
            onClick={() => alert('Opening full route map view...')}
            className="px-md py-2.5 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-lg hover:bg-surface-container-highest transition-all flex items-center gap-sm outline-none"
          >
            <span className="material-symbols-outlined text-[18px]">map</span> View Full Map
          </button>
          <button 
            onClick={() => alert('SMS alerts refreshed for delays.')}
            className="px-md py-2.5 bg-primary text-on-primary font-label-caps text-label-caps rounded-lg hover:brightness-110 transition-all flex items-center gap-sm shadow-md active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">notifications_active</span> Notify Me
          </button>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Left Column: Live Status & Driver Info */}
        <div className="col-span-12 lg:col-span-5 space-y-lg">
          {/* Tracker Card */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex justify-between items-center mb-lg border-b border-outline-variant/20 pb-md">
              <div className="flex items-center gap-sm">
                <span className="material-symbols-outlined text-primary">directions_bus</span>
                <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Active Bus Details</h3>
              </div>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-label-caps flex items-center gap-xs">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span> Live
              </span>
            </div>

            <div className="space-y-lg font-body-sm">
              <div className="grid grid-cols-2 gap-md p-md bg-surface-container-low rounded-xl">
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Bus Number</p>
                  <p className="font-title-sm text-primary font-bold">{routeInfo.busNo}</p>
                </div>
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Plate Number</p>
                  <p className="font-title-sm text-on-surface font-semibold">{routeInfo.licensePlate}</p>
                </div>
              </div>

              <div>
                <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Assigned Route</p>
                <p className="font-body-md text-on-surface font-semibold">{routeInfo.routeName}</p>
              </div>

              <div className="grid grid-cols-2 gap-md">
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Status</p>
                  <p className="font-body-md text-green-700 font-semibold">{routeInfo.status}</p>
                </div>
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Current Delay</p>
                  <p className="font-body-md text-error font-semibold">{routeInfo.delay}</p>
                </div>
              </div>

              <div className="border-t border-outline-variant/20 pt-md">
                <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Driver Profile</p>
                <div className="flex items-center justify-between mt-sm">
                  <div className="flex items-center gap-md">
                    <div className="w-10 h-10 rounded-full bg-primary-container/20 flex items-center justify-center text-primary font-bold">
                      {routeInfo.driverName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-body-sm font-bold text-on-surface">{routeInfo.driverName}</p>
                      <p className="text-[12px] text-secondary">Verified Driver</p>
                    </div>
                  </div>
                  <a href={`tel:${routeInfo.driverPhone}`} className="w-9 h-9 bg-primary/10 rounded-full text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                    <span className="material-symbols-outlined text-[18px]">call</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Fee Payment Widget */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant/20 pb-md">
              <span className="material-symbols-outlined text-primary">payments</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Transport Service Fees</h3>
            </div>
            <div className="flex justify-between items-center p-md bg-green-50 text-green-700 rounded-xl">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider font-label-caps">Current Term Fee Status</p>
                <p className="font-title-sm font-bold mt-xs">Fully Paid ($120.00)</p>
              </div>
              <span className="material-symbols-outlined text-[32px]">check_circle</span>
            </div>
            <p className="text-[11px] text-secondary mt-md">Renewal date: September 15, 2026. Coverage includes standard round-trip transit.</p>
          </div>
        </div>

        {/* Right Column: Route Stops Timeline */}
        <div className="col-span-12 lg:col-span-7">
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30 h-full">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant/20 pb-md">
              <span className="material-symbols-outlined text-primary">route</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Stops &amp; Schedule Timeline</h3>
            </div>

            <div className="relative border-l border-primary/20 ml-4 pl-8 space-y-lg my-md">
              {stops.map((stop, idx) => {
                const isDeparted = stop.status === 'Departed';
                const isArrived = stop.status === 'Arrived';
                const isNext = stop.status === 'Next Stop';

                return (
                  <div key={idx} className="relative">
                    {/* Circle Node indicator */}
                    <span className={`absolute -left-12 top-1 w-8 h-8 rounded-full border-4 flex items-center justify-center bg-white ${
                      isDeparted ? 'border-primary text-primary' :
                      isArrived ? 'border-green-600 text-green-600' :
                      isNext ? 'border-amber-500 text-amber-500 animate-pulse' :
                      'border-outline-variant text-outline'
                    }`}>
                      <span className="material-symbols-outlined text-xs">
                        {isDeparted ? 'check' : isArrived ? 'check' : isNext ? 'directions_bus' : 'schedule'}
                      </span>
                    </span>

                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className={`font-body-md font-bold ${isNext ? 'text-amber-600' : 'text-on-surface'}`}>{stop.name}</h4>
                        <p className="text-[11px] text-secondary mt-xs font-semibold uppercase tracking-wider font-label-caps">{stop.status}</p>
                      </div>
                      <span className="font-data-tabular font-semibold text-secondary text-body-sm">{stop.time}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
