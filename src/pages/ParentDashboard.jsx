import React, { useState } from 'react';

const initialMessages = [
  { id: 1, text: "Hello Sarah! Leo did exceptionally well in the science fair today. I've uploaded the photos to the portal.", time: '02:45 PM', sender: 'teacher' },
  { id: 2, text: "That's wonderful to hear! Thank you for the update. We're very proud of him.", time: '03:10 PM', sender: 'parent' }
];

export default function ParentDashboard() {
  const [messages, setMessages] = useState(initialMessages);
  const [inputText, setInputText] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const timeString = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: Date.now(),
      text: inputText,
      time: timeString,
      sender: 'parent'
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Trigger mock auto-response from teacher
    setTimeout(() => {
      const autoMsg = {
        id: Date.now() + 1,
        text: "You're welcome! Let me know if you have any questions about his homework for this week.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sender: 'teacher'
      };
      setMessages(prev => [...prev, autoMsg]);
    }, 1500);
  };

  return (
    <div className="max-w-max-container mx-auto w-full space-y-lg">
      {/* Header Section */}
      <div className="mb-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-lg">
        <div>
          <h1 className="font-display-lg text-display-lg text-primary mb-xs font-bold">Welcome back, Sarah!</h1>
          <p className="font-body-md text-body-md text-secondary">Here's what's happening with <span className="font-semibold text-on-surface">Leo's</span> school day.</p>
        </div>
        <div className="flex items-center gap-md">
          <div className="flex -space-x-2">
            <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-surface-container-highest">
              <img 
                className="w-full h-full object-cover" 
                alt="Student Headshot" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQhkIAnKsfs807wEJQZUYFqQh5DFmIDtt4h2p6fteKuSY1IYjAWsCS1lCOp60wkVFr_hYGWJyRHxLZwsBPZHqVj9MufNO77zS7bO4fBrREIoEaUV2CLDgzcNYtTXYmCD7NnzFY2QFpaY5jYXe9pKqMjPFB_uIerMebFaaFNOwT0qtM0FXhOgFOOyYXADczi1f_BTxzMwD9CKOHfmhysfg0sYo3B5AKA38wlyrBoTO358WQzBGeHTe8pwtozkoEN0CIwE4JJI8tEZ4"
              />
            </div>
            <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center bg-primary text-white text-xs font-bold">+1</div>
          </div>
          <button onClick={() => alert('New admission workflow started.')} className="bg-primary text-on-primary px-lg py-2.5 rounded-lg font-label-caps text-label-caps flex items-center gap-2 hover:bg-primary-container transition-all cursor-pointer">
            <span className="material-symbols-outlined text-[18px]">add</span> New Enrollment
          </button>
        </div>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg auto-rows-min">
        {/* Live Gate Status */}
        <div className="md:col-span-8 glass-card rounded-xl p-lg custom-shadow relative overflow-hidden bg-surface-container-lowest">
          <div className="flex justify-between items-center mb-lg">
            <div className="flex items-center gap-md">
              <div className="w-12 h-12 rounded-full bg-primary-fixed flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">fingerprint</span>
              </div>
              <div>
                <h3 className="font-title-sm text-title-sm font-bold">Gate Pass Activity</h3>
                <p className="text-body-sm text-secondary">Real-time security updates</p>
              </div>
            </div>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 font-label-caps">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              INSIDE CAMPUS
            </span>
          </div>

          <div className="space-y-md">
            <div className="flex items-center justify-between p-md bg-surface-container-low rounded-lg border border-outline-variant/30">
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded bg-white flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-primary font-bold">login</span>
                </div>
                <div>
                  <p className="font-data-tabular text-data-tabular font-semibold">Morning Entry</p>
                  <p className="text-[12px] text-secondary">Main Gate A</p>
                </div>
              </div>
              <p className="font-bold text-primary font-data-tabular">08:14 AM</p>
            </div>
            <div className="flex items-center justify-between p-md bg-white/50 rounded-lg opacity-60">
              <div className="flex items-center gap-md">
                <div className="w-10 h-10 rounded bg-white flex items-center justify-center shadow-sm">
                  <span className="material-symbols-outlined text-secondary">logout</span>
                </div>
                <div>
                  <p className="font-data-tabular text-data-tabular font-semibold">Afternoon Exit</p>
                  <p className="text-[12px] text-secondary">Expected Time</p>
                </div>
              </div>
              <p className="font-bold text-secondary font-data-tabular">03:30 PM</p>
            </div>
          </div>
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl"></div>
        </div>

        {/* Fees Widget */}
        <div className="md:col-span-4 glass-card rounded-xl p-lg custom-shadow flex flex-col justify-between border-primary/20 bg-surface-container-lowest">
          <div>
            <h3 className="font-title-sm text-title-sm mb-xs font-bold">Fees Status</h3>
            <p className="text-body-sm text-secondary mb-lg">Term 2 Tuition</p>
            <div className="mb-lg">
              <p className="text-[12px] text-secondary uppercase font-bold tracking-wider mb-1">Outstanding Balance</p>
              <p className="text-display-lg-mobile text-display-lg-mobile text-error font-extrabold">$1,240.00</p>
            </div>
          </div>
          <button 
            onClick={() => alert('Redirecting parent to invoice payment gateway...')}
            className="w-full bg-primary py-3 rounded-lg text-white font-bold flex items-center justify-center gap-md hover:brightness-110 active:scale-[0.98] transition-all"
          >
            <span className="material-symbols-outlined">payments</span>
            Pay Now
          </button>
          <p className="text-[11px] text-center text-secondary mt-md italic">Due in 4 days (Sep 15, 2026)</p>
        </div>

        {/* Latest Grades */}
        <div className="md:col-span-6 glass-card rounded-xl overflow-hidden custom-shadow bg-surface-container-lowest">
          <div className="p-lg border-b border-outline-variant/30 flex justify-between items-center bg-surface-container-low/50">
            <h3 className="font-title-sm text-title-sm font-bold">Latest Academic Grades</h3>
            <button onClick={() => alert('Opening full report card...')} className="text-primary text-xs font-bold hover:underline">View All</button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-surface-container-low text-[11px] font-bold">
                <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Subject</th>
                <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Assessment</th>
                <th className="px-lg py-md font-label-caps text-label-caps text-secondary">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 font-medium">
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="px-lg py-4 font-body-md text-body-md text-on-surface">Advanced Mathematics</td>
                <td className="px-lg py-4 text-body-sm text-secondary">Mid-Term Quiz</td>
                <td className="px-lg py-4"><span className="bg-green-100 text-green-700 px-2 py-0.5 rounded font-bold text-xs">A+</span></td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="px-lg py-4 font-body-md text-body-md text-on-surface">Physics</td>
                <td className="px-lg py-4 text-body-sm text-secondary">Lab Report 3</td>
                <td className="px-lg py-4"><span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold text-xs">A</span></td>
              </tr>
              <tr className="hover:bg-surface-container-low/50 transition-colors">
                <td className="px-lg py-4 font-body-md text-body-md text-on-surface">English Literature</td>
                <td className="px-lg py-4 text-body-sm text-secondary">Creative Writing</td>
                <td className="px-lg py-4"><span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-bold text-xs">B+</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Message Thread */}
        <div className="md:col-span-6 glass-card rounded-xl flex flex-col h-full min-h-[400px] custom-shadow bg-surface-container-lowest">
          <div className="p-lg border-b border-outline-variant/30 flex items-center justify-between bg-surface-container-low/50">
            <div className="flex items-center gap-md">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-primary font-bold">
                TH
              </div>
              <div>
                <h3 className="font-title-sm text-title-sm font-bold">Ms. Henderson</h3>
                <p className="text-[11px] text-green-600 font-bold">Online</p>
              </div>
            </div>
            <button className="material-symbols-outlined text-secondary">more_vert</button>
          </div>
          <div className="flex-1 p-lg space-y-lg overflow-y-auto bg-surface/30 max-h-[250px] custom-scrollbar">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.sender === 'parent' ? 'items-end' : 'items-start'}`}>
                <div className={`p-md rounded-xl shadow-sm max-w-[80%] border border-outline-variant/10 ${
                  msg.sender === 'parent' 
                    ? 'bg-primary text-white rounded-tr-none' 
                    : 'bg-white text-on-surface rounded-tl-none'
                }`}>
                  <p className="text-body-sm font-medium">{msg.text}</p>
                </div>
                <span className="text-[10px] text-secondary mt-1 ml-1 font-semibold">{msg.time}</span>
              </div>
            ))}
          </div>
          <form onSubmit={handleSendMessage} className="p-md border-t border-outline-variant/30 flex gap-md items-center bg-surface-container-low/30">
            <button type="button" className="material-symbols-outlined text-secondary hover:text-primary transition-colors">attach_file</button>
            <input 
              className="flex-1 bg-white border border-outline-variant rounded-lg py-2 px-3 text-body-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all" 
              placeholder="Type your message..." 
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            <button type="submit" className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white active:scale-90 transition-transform hover:brightness-110">
              <span className="material-symbols-outlined">send</span>
            </button>
          </form>
        </div>

        {/* Attendance Summary */}
        <div className="md:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
          <div className="glass-card p-lg rounded-xl flex items-center gap-lg custom-shadow bg-surface-container-lowest">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>calendar_today</span>
            </div>
            <div>
              <p className="text-body-sm text-secondary mb-1 font-medium">Attendance</p>
              <h4 className="text-headline-md font-bold text-primary font-bold">98.5%</h4>
              <p className="text-[11px] text-green-600 font-bold">+1.2% this month</p>
            </div>
          </div>
          <div className="glass-card p-lg rounded-xl flex items-center gap-lg custom-shadow bg-surface-container-lowest">
            <div className="w-14 h-14 rounded-full bg-on-tertiary-container/10 flex items-center justify-center text-tertiary shrink-0">
              <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>history_edu</span>
            </div>
            <div>
              <p className="text-body-sm text-secondary mb-1 font-medium">Rank</p>
              <h4 className="text-headline-md font-bold text-on-surface font-bold">4th</h4>
              <p className="text-[11px] text-secondary font-bold">In Class 10-A</p>
            </div>
          </div>
          <div className="glass-card p-lg rounded-xl flex items-center gap-lg custom-shadow bg-surface-container-lowest">
            <div className="w-14 h-14 rounded-full bg-error-container/20 flex items-center justify-center text-error shrink-0">
              <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>warning</span>
            </div>
            <div>
              <p className="text-body-sm text-secondary mb-1 font-medium">Late Marks</p>
              <h4 className="text-headline-md font-bold text-error font-bold font-bold">02</h4>
              <p className="text-[11px] text-error font-bold">Caution threshold: 05</p>
            </div>
          </div>
          <div className="glass-card p-lg rounded-xl flex items-center gap-lg custom-shadow bg-surface-container-lowest">
            <div className="w-14 h-14 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary shrink-0">
              <span className="material-symbols-outlined" style={{ fontSize: '32px' }}>emoji_events</span>
            </div>
            <div>
              <p className="text-body-sm text-secondary mb-1 font-medium">Credits</p>
              <h4 className="text-headline-md font-bold text-on-surface font-bold">1,450</h4>
              <p className="text-[11px] text-primary font-bold">Redeemable Rewards</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
