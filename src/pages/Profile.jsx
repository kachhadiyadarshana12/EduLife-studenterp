import React, { useState } from 'react';

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: 'Marcus Vane',
    studentId: 'EDU-2024-089',
    rollNo: '24',
    grade: 'Grade 10-C',
    gender: 'Male',
    dob: 'May 14, 2011',
    bloodGroup: 'A+',
    nationality: 'American',
    email: 'marcus.vane@student.global.edu',
    phone: '+1 (555) 019-8765',
    address: '452 Pinecrest Ave, Seattle, WA 98101',
    fatherName: 'Arthur Vane',
    fatherPhone: '+1 (555) 012-9876',
    motherName: 'Sarah Vane',
    motherPhone: '+1 (555) 012-3456',
    emergencyContact: 'Sarah Vane (+1 (555) 012-3456)',
    houseGroup: 'Apollo Red House',
    sportsClub: 'Varsity Soccer Team',
  });

  const handleSave = (e) => {
    e.preventDefault();
    setIsEditing(false);
    alert('Profile update request submitted to school administration for review.');
  };

  return (
    <div className="flex-1 p-lg max-w-max-container mx-auto w-full space-y-lg">
      {/* Banner & Header Card */}
      <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30">
        {/* Decorative Top Banner */}
        <div className="h-32 sm:h-48 bg-gradient-to-r from-primary via-surface-tint to-primary-container relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent)]"></div>
          <div className="absolute bottom-4 right-4 bg-white/20 backdrop-blur-md px-md py-1 rounded-full text-surface-container-lowest text-xs font-bold font-label-caps">
            Active Student
          </div>
        </div>

        {/* User Quick Info */}
        <div className="px-lg pb-lg pt-0 relative flex flex-col sm:flex-row items-center sm:items-end gap-md sm:gap-lg -mt-10 sm:-mt-16">
          <div className="relative">
            <img
              className="w-24 h-24 sm:w-32 sm:h-32 rounded-2xl object-cover ring-4 ring-surface-container-lowest shadow-lg bg-white"
              alt="Student Avatar"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzSatm2EzA_WJH8dtK9Z13dW57DDbsdQq7UCyPwUvz4gJ9-L7qj_YYtsLUrBlgszB5HwEoq_6JLgIvccpI235HkUhpeLihVyjMU5tLHmjWhvlBEB7MltQ5-QIshE5ZnxlNKNxmrl8x4977xI8BqiQJ8rPEjvNJX7cVWtDhNj2ySYs9sll8rbF4RZtCGppRRUciPYOqCYA5wV76fCD-FYeq1kW7IFWby6BwVXVWpUGKjZxTpBhD23OdmIGi2r_hh23HWHpiE-CEjq4"
            />
          </div>
          <div className="flex-1 text-center sm:text-left mt-2">
            <div className="flex flex-col sm:flex-row sm:items-center gap-sm sm:gap-md">
              <h2 className="font-headline-md text-headline-md text-on-surface font-bold">{profile.fullName}</h2>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider self-center sm:self-auto font-label-caps">
                {profile.studentId}
              </span>
            </div>
            <p className="font-body-md text-body-md text-secondary mt-1">{profile.grade} • Roll No: {profile.rollNo}</p>
          </div>
          <div className="flex gap-md mt-md sm:mt-0">
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="px-lg py-2.5 bg-surface-container-high text-primary font-label-caps text-label-caps rounded-lg hover:bg-surface-container-highest transition-all flex items-center gap-sm outline-none"
            >
              <span className="material-symbols-outlined text-[18px]">{isEditing ? 'close' : 'edit'}</span>
              {isEditing ? 'Cancel Edit' : 'Edit Request'}
            </button>
            <button
              onClick={() => alert('Student ID Card ready to print!')}
              className="px-lg py-2.5 bg-primary text-on-primary font-label-caps text-label-caps rounded-lg hover:brightness-110 transition-all flex items-center gap-sm shadow-md active:scale-95"
            >
              <span className="material-symbols-outlined text-[18px]">badge</span> Print ID Card
            </button>
          </div>
        </div>
      </div>

      {/* Bento Grid Content */}
      <div className="grid grid-cols-12 gap-lg">
        {/* Left Column: Personal details */}
        <div className="col-span-12 lg:col-span-8 space-y-lg">
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant/20 pb-md">
              <span className="material-symbols-outlined text-primary">account_box</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Personal Information</h3>
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="space-y-lg">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                  <div>
                    <label className="font-label-caps text-label-caps text-secondary block mb-xs">Full Name</label>
                    <input
                      className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-md py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-body-md"
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="font-label-caps text-label-caps text-secondary block mb-xs">Email Address</label>
                    <input
                      className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-md py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-body-md"
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      required
                    />
                  </div>
                  <div>
                    <label className="font-label-caps text-label-caps text-secondary block mb-xs">Contact Number</label>
                    <input
                      className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-md py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-body-md"
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="font-label-caps text-label-caps text-secondary block mb-xs">Residential Address</label>
                    <input
                      className="w-full bg-surface-container-low border border-outline-variant rounded-lg px-md py-2 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all text-body-md"
                      type="text"
                      value={profile.address}
                      onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-md border-t border-outline-variant/20 pt-md">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-md py-2 bg-surface-container-high rounded-lg text-primary font-bold text-body-sm hover:bg-surface-container-highest transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-lg py-2 bg-primary text-on-primary rounded-lg font-bold text-body-sm hover:brightness-110 transition-all shadow-md"
                  >
                    Submit Request
                  </button>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-lg gap-x-xl font-body-sm">
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Full Name</p>
                  <p className="font-body-md text-on-surface font-semibold">{profile.fullName}</p>
                </div>
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Date of Birth</p>
                  <p className="font-body-md text-on-surface font-semibold">{profile.dob}</p>
                </div>
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Gender / Blood Group</p>
                  <p className="font-body-md text-on-surface font-semibold">{profile.gender} / {profile.bloodGroup}</p>
                </div>
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Nationality</p>
                  <p className="font-body-md text-on-surface font-semibold">{profile.nationality}</p>
                </div>
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">School Email</p>
                  <p className="font-body-md text-on-surface font-semibold text-primary">{profile.email}</p>
                </div>
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Mobile Number</p>
                  <p className="font-body-md text-on-surface font-semibold">{profile.phone}</p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Residential Address</p>
                  <p className="font-body-md text-on-surface font-semibold">{profile.address}</p>
                </div>
              </div>
            )}
          </div>

          {/* Academic Profile */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant/20 pb-md">
              <span className="material-symbols-outlined text-primary">school</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Academic Status</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-md mb-lg">
              <div className="p-md bg-surface-container-low rounded-xl text-center">
                <p className="font-label-caps text-label-caps text-secondary mb-1">GPA Score</p>
                <p className="text-[32px] font-bold text-primary">3.88 / 4.0</p>
              </div>
              <div className="p-md bg-surface-container-low rounded-xl text-center">
                <p className="font-label-caps text-label-caps text-secondary mb-1">Class Rank</p>
                <p className="text-[32px] font-bold text-secondary">04 / 32</p>
              </div>
              <div className="p-md bg-surface-container-low rounded-xl text-center">
                <p className="font-label-caps text-label-caps text-secondary mb-1">Attendance Rate</p>
                <p className="text-[32px] font-bold text-green-700">96.4%</p>
              </div>
            </div>
            <div className="space-y-md">
              <h4 className="font-body-md text-on-surface font-bold">Current Enrolled Courses</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-sm">
                {[
                  { subject: 'Honors Calculus A', code: 'MTH-101', score: 'A' },
                  { subject: 'Advanced Placement Chemistry', code: 'CHM-202', score: 'A-' },
                  { subject: 'World Literature & Rhetoric', code: 'ENG-105', score: 'B+' },
                  { subject: 'Global History & Politics', code: 'HIS-110', score: 'A' },
                ].map((subject, idx) => (
                  <div key={idx} className="flex justify-between items-center p-md bg-surface-container-low/50 border border-outline-variant/20 rounded-lg">
                    <div>
                      <p className="text-body-sm font-bold">{subject.subject}</p>
                      <p className="text-[11px] text-secondary">{subject.code}</p>
                    </div>
                    <span className="bg-primary-container text-on-primary-container text-xs font-bold px-3 py-1 rounded">{subject.score}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Family Contacts & Extras */}
        <div className="col-span-12 lg:col-span-4 space-y-lg">
          {/* Family Card */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant/20 pb-md">
              <span className="material-symbols-outlined text-primary">family_restroom</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Family Contacts</h3>
            </div>
            <div className="space-y-lg font-body-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Mother</p>
                  <p className="font-body-md text-on-surface font-semibold">{profile.motherName}</p>
                  <p className="text-[12px] text-secondary">{profile.motherPhone}</p>
                </div>
                <a href={`tel:${profile.motherPhone}`} className="w-8 h-8 bg-primary/10 rounded-full text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <span className="material-symbols-outlined text-[16px]">call</span>
                </a>
              </div>
              <div className="flex justify-between items-start border-t border-outline-variant/20 pt-md">
                <div>
                  <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs">Father</p>
                  <p className="font-body-md text-on-surface font-semibold">{profile.fatherName}</p>
                  <p className="text-[12px] text-secondary">{profile.fatherPhone}</p>
                </div>
                <a href={`tel:${profile.fatherPhone}`} className="w-8 h-8 bg-primary/10 rounded-full text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <span className="material-symbols-outlined text-[16px]">call</span>
                </a>
              </div>
              <div className="p-md bg-surface-container-low rounded-lg border border-outline-variant/20">
                <p className="text-secondary font-bold uppercase text-[10px] tracking-wider mb-xs text-error">Emergency Contact</p>
                <p className="font-body-md text-on-surface font-bold">{profile.emergencyContact}</p>
              </div>
            </div>
          </div>

          {/* Documents Dossier */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant/20 pb-md">
              <span className="material-symbols-outlined text-primary">folder_open</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Documents Dossier</h3>
            </div>
            <div className="space-y-sm">
              {[
                { name: 'Admissions_Offer_Letter.pdf', size: '2.4 MB' },
                { name: 'Report_Card_Grade_9_Final.pdf', size: '1.8 MB' },
                { name: 'Immunization_Record.pdf', size: '940 KB' },
              ].map((doc, idx) => (
                <div key={idx} className="flex justify-between items-center p-sm border border-outline-variant/20 rounded-lg hover:bg-surface-container-low transition-colors">
                  <div className="flex items-center gap-sm min-w-0">
                    <span className="material-symbols-outlined text-secondary">description</span>
                    <div className="min-w-0">
                      <p className="text-body-sm font-bold truncate">{doc.name}</p>
                      <p className="text-[10px] text-secondary">{doc.size}</p>
                    </div>
                  </div>
                  <button onClick={() => alert(`Downloading ${doc.name}...`)} className="p-1 hover:bg-surface-container-highest rounded text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined text-sm">download</span>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Group Activities */}
          <div className="bg-surface-container-lowest rounded-xl p-lg shadow-sm border border-outline-variant/30">
            <div className="flex items-center gap-sm mb-lg border-b border-outline-variant/20 pb-md">
              <span className="material-symbols-outlined text-primary">emoji_events</span>
              <h3 className="font-title-sm text-title-sm text-on-surface font-bold">Activities &amp; House</h3>
            </div>
            <div className="space-y-md font-body-sm">
              <div>
                <p className="text-secondary font-bold uppercase text-[10px] mb-xs">School House</p>
                <p className="font-body-md text-error font-bold flex items-center gap-sm">
                  <span className="material-symbols-outlined">shield</span> {profile.houseGroup}
                </p>
              </div>
              <div>
                <p className="text-secondary font-bold uppercase text-[10px] mb-xs">Sports &amp; Clubs</p>
                <p className="font-body-md text-on-surface font-semibold flex items-center gap-sm">
                  <span className="material-symbols-outlined">sports_soccer</span> {profile.sportsClub}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
