import React, { useState } from 'react';

const initialTransactions = [
  { id: 'AM-42', name: 'Alexander Mitchell', studentId: 'EDU-2023-042', grade: 'Grade 10-A', amount: 1250, status: 'Paid', date: '24 Oct 2026' },
  { id: 'SW-18', name: 'Sophia Wright', studentId: 'EDU-2023-118', grade: 'Grade 12-C', amount: 2400, status: 'Due', date: '--' },
  { id: 'LH-95', name: 'Lucas Henderson', studentId: 'EDU-2023-095', grade: 'Grade 10-A', amount: 1250, status: 'Overdue', date: '15 Oct 2026' },
  { id: 'EC-44', name: 'Emma Chen', studentId: 'EDU-2023-144', grade: 'Grade 11-B', amount: 1850, status: 'Paid', date: '22 Oct 2026' }
];

export default function Fees() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [selectedClass, setSelectedClass] = useState('All Classes');
  const [studentSearch, setStudentSearch] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Card');

  const handleCollectPayment = (e) => {
    e.preventDefault();
    if (!studentSearch || !paymentAmount) return;

    const amountNum = parseFloat(paymentAmount);
    const newTx = {
      id: `TX-${Date.now().toString().slice(-4)}`,
      name: studentSearch,
      studentId: `EDU-2026-${Math.floor(Math.random() * 800) + 100}`,
      grade: 'Grade 10-A',
      amount: amountNum,
      status: 'Paid',
      date: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' })
    };

    setTransactions([newTx, ...transactions]);
    setStudentSearch('');
    setPaymentAmount('');
    alert(`Payment of $${amountNum.toLocaleString()} processed successfully for ${studentSearch}!`);
  };

  const filteredTransactions = transactions.filter(t => {
    if (selectedClass === 'All Classes') return true;
    return t.grade === selectedClass;
  });

  const totalCollected = transactions
    .filter(t => t.status === 'Paid')
    .reduce((sum, t) => sum + t.amount, 312800); // base initial sum

  return (
    <div className="p-lg max-w-[1440px] w-full mx-auto space-y-lg">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md">
        <div>
          <h2 className="font-headline-md text-headline-md text-primary font-bold">Fee Management</h2>
          <p className="font-body-sm text-body-sm text-secondary">Academic Session: 2026-27 (Term 2)</p>
        </div>
        <div className="flex gap-sm">
          <button 
            onClick={() => alert('Transactions report exported as Excel.')}
            className="flex items-center gap-2 px-lg py-2.5 rounded-lg bg-surface-container-highest text-primary font-label-caps text-label-caps border border-primary/10 hover:bg-surface-container-high transition-colors"
          >
            <span className="material-symbols-outlined text-[18px]">download</span> Export Report
          </button>
          <button 
            onClick={() => document.getElementById('collect-payment-input')?.focus()}
            className="flex items-center gap-2 px-lg py-2.5 rounded-lg bg-primary text-on-primary font-label-caps text-label-caps hover:opacity-90 transition-all shadow-md active:scale-95"
          >
            <span className="material-symbols-outlined text-[18px]">add_card</span> Quick Payment
          </button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
        <div className="glass-card p-lg rounded-xl shadow-sm border-l-4 border-primary hover:shadow-md transition-shadow bg-surface-container-lowest">
          <p className="font-label-caps text-label-caps text-secondary font-bold">Total Expected</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display-lg text-display-lg text-primary font-bold">$420.5K</span>
            <span className="text-xs text-secondary">Target</span>
          </div>
          <div className="mt-4 h-1.5 w-full bg-surface-container-low rounded-full overflow-hidden">
            <div className="h-full bg-primary w-[75%] rounded-full"></div>
          </div>
        </div>
        <div className="glass-card p-lg rounded-xl shadow-sm border-l-4 border-green-500 hover:shadow-md transition-shadow bg-surface-container-lowest">
          <p className="font-label-caps text-label-caps text-secondary font-bold">Collected</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display-lg text-display-lg text-on-surface font-bold">
              ${(totalCollected / 1000).toFixed(1)}K
            </span>
            <span className="text-xs text-green-600 font-bold">+12% vs LY</span>
          </div>
          <p className="text-[10px] text-secondary mt-1">Updated just now</p>
        </div>
        <div className="glass-card p-lg rounded-xl shadow-sm border-l-4 border-amber-500 hover:shadow-md transition-shadow bg-surface-container-lowest">
          <p className="font-label-caps text-label-caps text-secondary font-bold">Outstanding</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display-lg text-display-lg text-on-surface font-bold">$94.2K</span>
            <span className="text-xs text-amber-600 font-bold">22.4% Due</span>
          </div>
          <p className="text-[10px] text-secondary mt-1">68 Students Pending</p>
        </div>
        <div className="glass-card p-lg rounded-xl shadow-sm border-l-4 border-error hover:shadow-md transition-shadow bg-surface-container-lowest">
          <p className="font-label-caps text-label-caps text-secondary font-bold">Overdue (&gt;30 Days)</p>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="font-display-lg text-display-lg text-error font-bold">$13.5K</span>
            <span className="text-xs text-error font-bold">Critical</span>
          </div>
          <p className="text-[10px] text-secondary mt-1">12 Defaulters Identified</p>
        </div>
      </div>

      {/* Main Workspace Bento Grid */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Left Column: Ledger and Reports */}
        <div className="col-span-12 lg:col-span-8 space-y-lg">
          {/* Student Ledger Table */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant overflow-hidden">
            <div className="px-lg py-md border-b border-outline-variant flex justify-between items-center bg-surface-container-low/50">
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Recent Fee Activity</h3>
              <div className="flex gap-2">
                <select 
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="bg-surface-container-lowest border border-outline-variant rounded-lg text-xs font-label-caps py-1 px-2 outline-none"
                >
                  <option>All Classes</option>
                  <option>Grade 10-A</option>
                  <option>Grade 11-B</option>
                </select>
                <button className="p-1 hover:bg-surface-container-high rounded transition-colors material-symbols-outlined text-secondary">filter_list</button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-container-low text-secondary font-label-caps text-[11px] border-b border-outline-variant">
                  <tr>
                    <th className="px-lg py-4">Student Name</th>
                    <th className="px-lg py-4">Class</th>
                    <th className="px-lg py-4">Amount</th>
                    <th className="px-lg py-4">Status</th>
                    <th className="px-lg py-4">Date</th>
                    <th className="px-lg py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="font-data-tabular text-data-tabular divide-y divide-outline-variant">
                  {filteredTransactions.map((t) => (
                    <tr key={t.id} className="hover:bg-surface-container-low/40 transition-colors group">
                      <td className="px-lg py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs ${
                            t.status === 'Paid' ? 'bg-primary/10 text-primary' : (t.status === 'Due' ? 'bg-amber-100 text-amber-700' : 'bg-error-container text-error')
                          }`}>
                            {t.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-semibold text-on-surface">{t.name}</p>
                            <p className="text-[10px] text-secondary">ID: {t.studentId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-lg py-4 text-on-surface-variant">{t.grade}</td>
                      <td className="px-lg py-4 font-bold text-on-surface">${t.amount.toLocaleString()}</td>
                      <td className="px-lg py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          t.status === 'Paid' 
                            ? 'bg-green-100 text-green-800' 
                            : (t.status === 'Due' ? 'bg-amber-100 text-amber-800' : 'bg-red-100 text-red-800')
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                            t.status === 'Paid' ? 'bg-green-500' : (t.status === 'Due' ? 'bg-amber-500' : 'bg-red-500')
                          }`}></span> 
                          {t.status}
                        </span>
                      </td>
                      <td className="px-lg py-4 text-secondary">{t.date}</td>
                      <td className="px-lg py-4 text-right">
                        <button 
                          onClick={() => alert(`Showing receipt details for ${t.name}...`)}
                          className="text-primary hover:underline font-label-caps font-bold"
                        >
                          {t.status === 'Paid' ? 'Receipt' : (t.status === 'Due' ? 'Collect' : 'Remind')}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-md flex justify-center border-t border-outline-variant bg-surface-container-low/20">
              <button 
                onClick={() => alert('Transactions history expanded.')}
                className="text-primary font-label-caps text-label-caps hover:bg-primary/5 px-4 py-2 rounded-lg transition-colors font-bold"
              >
                View All Transactions
              </button>
            </div>
          </div>

          {/* Defaulter Analysis Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant">
              <h3 className="font-title-sm text-title-sm mb-4 font-bold">Defaulter Trend</h3>
              <div className="h-48 flex items-end justify-between gap-2 px-2">
                {[
                  { month: 'Jul', height: '40%' },
                  { month: 'Aug', height: '32%' },
                  { month: 'Sep', height: '25%' },
                  { month: 'Oct', height: '45%' },
                  { month: 'Nov', height: '18%' },
                  { month: 'Dec', height: '12%' }
                ].map((bar, idx) => (
                  <div key={idx} className="w-full bg-error-container/40 rounded-t-lg relative group h-full flex items-end">
                    <div className="w-full bg-error rounded-t-lg transition-all" style={{ height: bar.height }}></div>
                    <span className="hidden group-hover:block absolute -top-8 left-1/2 -translate-x-1/2 bg-inverse-surface text-white text-[10px] px-2 py-1 rounded whitespace-nowrap z-10">
                      {bar.month}: {bar.height}
                    </span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between mt-4 font-label-caps text-[10px] text-secondary font-bold">
                <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
              </div>
            </div>

            <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant">
              <h3 className="font-title-sm text-title-sm mb-4 font-bold">Urgent Actions</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low border border-outline-variant/30">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-amber-500">warning</span>
                    <div>
                      <p className="font-label-caps text-label-caps font-bold">Bulk SMS Reminder</p>
                      <p className="text-[10px] text-secondary">68 students have unpaid dues</p>
                    </div>
                  </div>
                  <button onClick={() => alert('Bulk SMS sent!')} className="bg-primary text-on-primary px-3 py-1.5 rounded-lg text-xs font-bold hover:scale-105 active:scale-95 transition-all">Send</button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low border border-outline-variant/30">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary">mail</span>
                    <div>
                      <p className="font-label-caps text-label-caps font-bold">Email Statements</p>
                      <p className="text-[10px] text-secondary">Monthly summary to parents</p>
                    </div>
                  </div>
                  <button onClick={() => alert('Monthly statement emails queued.')} className="bg-primary text-on-primary px-3 py-1.5 rounded-lg text-xs font-bold hover:scale-105 active:scale-95 transition-all">Draft</button>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-surface-container-low border border-outline-variant/30">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-error">call</span>
                    <div>
                      <p className="font-label-caps text-label-caps font-bold">Follow-up Call List</p>
                      <p className="text-[10px] text-secondary">12 Critical defaulters (&gt;60 days)</p>
                    </div>
                  </div>
                  <button onClick={() => alert('Opening follow-up call roster...')} className="bg-primary text-on-primary px-3 py-1.5 rounded-lg text-xs font-bold hover:scale-105 active:scale-95 transition-all">View</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Quick Forms and Setup */}
        <div className="col-span-12 lg:col-span-4 space-y-lg">
          {/* Quick Payment Form */}
          <div className="bg-primary-container text-on-primary-container p-lg rounded-xl shadow-lg relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 bg-on-primary-container/10 rounded-full blur-2xl"></div>
            <h3 className="font-title-sm text-title-sm mb-4 relative z-10 font-bold">Collect Payment</h3>
            <form onSubmit={handleCollectPayment} className="space-y-4 relative z-10">
              <div>
                <label className="font-label-caps text-[10px] opacity-80 mb-1 block font-bold">Student Search</label>
                <div className="relative">
                  <input 
                    id="collect-payment-input"
                    className="w-full bg-white/10 border border-white/20 rounded-lg text-white placeholder:text-white/50 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-on-primary-container/40" 
                    placeholder="Search ID or Name" 
                    type="text"
                    required
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/50 text-sm">person_search</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-label-caps text-[10px] opacity-80 mb-1 block font-bold">Amount ($)</label>
                  <input 
                    className="w-full bg-white/10 border border-white/20 rounded-lg text-white py-2 px-3 focus:outline-none" 
                    type="number"
                    required
                    value={paymentAmount}
                    onChange={(e) => setPaymentAmount(e.target.value)}
                  />
                </div>
                <div>
                  <label className="font-label-caps text-[10px] opacity-80 mb-1 block font-bold">Method</label>
                  <select 
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full bg-white/10 border border-white/20 rounded-lg text-white py-2 px-3 focus:outline-none appearance-none"
                  >
                    <option className="text-on-surface" value="Card">Card</option>
                    <option className="text-on-surface" value="Cash">Cash</option>
                    <option className="text-on-surface" value="Bank Transfer">Bank Transfer</option>
                  </select>
                </div>
              </div>
              <button className="w-full bg-white text-primary font-bold py-3 rounded-lg hover:bg-surface-container-lowest transition-colors shadow-md active:scale-[0.98] transition-all" type="submit">
                Complete Transaction
              </button>
            </form>
          </div>

          {/* Fee Structure Setup */}
          <div className="bg-surface-container-lowest p-lg rounded-xl shadow-sm border border-outline-variant">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-title-sm text-title-sm font-bold">Structure Setup</h3>
              <button className="material-symbols-outlined text-primary text-xl">settings_applications</button>
            </div>
            <div className="space-y-3">
              <div className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/30 flex justify-between items-center group cursor-pointer hover:border-primary/50 transition-all">
                <div>
                  <p className="font-label-caps text-label-caps font-bold">Primary (Grades 1-5)</p>
                  <p className="text-[10px] text-secondary font-medium">Annual: $8,500.00 • 3 Installments</p>
                </div>
                <span className="material-symbols-outlined text-secondary group-hover:text-primary transition-colors">chevron_right</span>
              </div>
              <div className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/30 flex justify-between items-center group cursor-pointer hover:border-primary/50 transition-all">
                <div>
                  <p className="font-label-caps text-label-caps font-bold">Middle (Grades 6-8)</p>
                  <p className="text-[10px] text-secondary font-medium">Annual: $12,200.00 • 4 Installments</p>
                </div>
                <span className="material-symbols-outlined text-secondary group-hover:text-primary transition-colors">chevron_right</span>
              </div>
              <div className="p-3 bg-surface-container-low rounded-lg border border-outline-variant/30 flex justify-between items-center group cursor-pointer hover:border-primary/50 transition-all">
                <div>
                  <p className="font-label-caps text-label-caps font-bold">Senior (Grades 9-12)</p>
                  <p className="text-[10px] text-secondary font-medium">Annual: $16,800.00 • 4 Installments</p>
                </div>
                <span className="material-symbols-outlined text-secondary group-hover:text-primary transition-colors">chevron_right</span>
              </div>
            </div>
            <button className="mt-4 w-full border border-dashed border-primary/40 text-primary py-2.5 rounded-lg text-xs font-bold hover:bg-primary/5 transition-colors">
              + Add New Fee Category
            </button>
          </div>

          {/* Visual Promo Card */}
          <div className="relative h-48 rounded-xl overflow-hidden shadow-sm group bg-surface-dim">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
              style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBVkRS7jpf5iREXKOLSwpCOEiCAhspq2pHwpSFZfDKRsxlkn2n9BoME6xQYx9aqm5XPRPhlbUYTj8Cz9l5pFZbSKdwsZgnlDVu7-yDR-wsug62fSpH7dnrjrfzQ3CRgXwDBu2ECqyHzInfzztuHer6s5oR_CGFAU4L77HOPjxueAKiK2Cnq_y16Y2ntoC-z9nK150uNUOPT_DFTw8-5vPidGqImFLxdfxRAImZonAzGnQwl1gg4yF_GTiVQppM-zSvwgnwewZAWO7Q')" }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary/90 to-transparent flex flex-col justify-end p-lg">
              <p className="text-white font-bold leading-tight">Advanced Financial Planning</p>
              <p className="text-white/80 text-[10px] mt-1 font-medium">Forecast next semester's revenue based on current enrollment trends.</p>
              <button className="mt-3 text-white text-[10px] font-bold flex items-center gap-1 group/btn hover:underline">
                Learn More <span className="material-symbols-outlined text-[14px] group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
