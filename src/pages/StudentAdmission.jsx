import React, { useState } from 'react';

export default function StudentAdmission() {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 6;
  const stepTitles = [
    "Student Details",
    "Parent Details",
    "Document Upload",
    "Class Assignment",
    "Fee Setup",
    "Review & ID"
  ];

  // Form states
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [dob, setDob] = useState('2016-01-01');
  const [gender, setGender] = useState('Male');
  const [address, setAddress] = useState('');
  const [nationality, setNationality] = useState('United Kingdom');
  const [bloodGroup, setBloodGroup] = useState('O+');

  // Parents states
  const [fatherName, setFatherName] = useState('');
  const [fatherOccupation, setFatherOccupation] = useState('');
  const [fatherPhone, setFatherPhone] = useState('');
  const [motherName, setMotherName] = useState('');
  const [motherOccupation, setMotherOccupation] = useState('');
  const [motherPhone, setMotherPhone] = useState('');
  const [emergencyName, setEmergencyName] = useState('');
  const [emergencyPhone, setEmergencyPhone] = useState('');

  // Documents states
  const [documents, setDocuments] = useState({
    birthCertificate: null,
    previousReport: null,
    medicalRecord: null
  });

  // Assignment states
  const [academicYear, setAcademicYear] = useState('2024-2025');
  const [admissionDate, setAdmissionDate] = useState('2024-09-01');
  const [grade, setGrade] = useState('Grade 3');
  const [section, setSection] = useState('A (Elite)');
  const [transportService, setTransportService] = useState(false);
  const [lunchProgram, setLunchProgram] = useState(false);
  const [hostelAccommodation, setHostelAccommodation] = useState(false);

  // Fees states
  const [paymentSchedule, setPaymentSchedule] = useState('Standard (10 Months)');
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);

  // Review states
  const [certified, setCertified] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleApplyDiscount = () => {
    if (discountCode.trim()) {
      setDiscountApplied(true);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!certified) {
      alert("Please certify that all information is correct by checking the declaration box.");
      return;
    }
    setSubmitted(true);
    alert('Admission Process Completed Successfully!');
  };

  const getStepIcon = (step) => {
    const icons = ["person", "family_restroom", "upload_file", "school", "payments", "badge"];
    return icons[step - 1];
  };

  // Calculations for Tuition & Services
  const baseTuition = 450;
  const annualFee = 1200;
  const labFee = 150;
  const techFee = 75;
  const transportCost = transportService ? 120 : 0;
  const lunchCost = lunchProgram ? 85 : 0;
  const hostelCost = hostelAccommodation ? 450 : 0;
  
  let subTotal = annualFee + baseTuition + labFee + techFee + transportCost + lunchCost + hostelCost;
  if (discountApplied) {
    subTotal = subTotal * 0.9; // 10% off
  }

  return (
    <div className="space-y-lg max-w-max-container w-full mx-auto pb-xl">
      {/* Breadcrumbs */}
      <nav className="flex items-center text-label-caps font-label-caps text-secondary">
        <span>DASHBOARD</span>
        <span className="material-symbols-outlined text-[14px] mx-2">chevron_right</span>
        <span className="text-primary font-bold">ADMISSIONS WORKFLOW</span>
      </nav>

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md">
        <div>
          <h3 className="font-display-lg text-display-lg text-on-surface">New Enrollment</h3>
          <p className="text-secondary font-body-md mt-xs">Complete all steps to generate a student ID and admit to class.</p>
        </div>
        <div className="flex gap-sm bg-surface-container-highest rounded-lg p-1">
          <button className="px-md py-2 rounded-md bg-surface-container-lowest shadow-sm text-primary font-bold text-body-sm">Individual</button>
          <button className="px-md py-2 rounded-md text-secondary font-medium text-body-sm hover:bg-surface-container-low" onClick={() => alert('Bulk Upload feature coming soon!')}>Bulk Upload</button>
        </div>
      </div>

      {/* Progress Stepper */}
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-lg">
        <div className="flex items-center justify-between relative">
          {/* Progress Line Background */}
          <div className="absolute top-5 left-8 right-8 h-[2px] bg-outline-variant -z-10"></div>
          {/* Active Progress Line */}
          <div 
            className="absolute top-5 left-8 h-[2px] bg-primary -z-10 transition-all duration-500" 
            style={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
          ></div>
          
          {stepTitles.map((title, index) => {
            const stepNum = index + 1;
            const isCompleted = stepNum < currentStep;
            const isActive = stepNum === currentStep;
            
            let circleClass = "w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ";
            let labelClass = "font-label-caps text-[11px] font-bold uppercase tracking-wider mt-sm ";
            
            if (isCompleted) {
              circleClass += "border-primary bg-primary-container text-primary shadow-sm";
              labelClass += "text-primary";
            } else if (isActive) {
              circleClass += "border-primary bg-primary text-white shadow-md";
              labelClass += "text-primary";
            } else {
              circleClass += "border-outline-variant bg-surface-container-lowest text-secondary";
              labelClass += "text-secondary";
            }

            return (
              <div key={stepNum} className="flex flex-col items-center group cursor-pointer" onClick={() => setCurrentStep(stepNum)}>
                <div className={circleClass}>
                  {isCompleted ? (
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
                  ) : (
                    <span className="material-symbols-outlined">{getStepIcon(stepNum)}</span>
                  )}
                </div>
                <span className={labelClass}>{title.split(' ')[0]}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-surface-container-lowest rounded-xl shadow-lg border border-outline-variant/20 overflow-hidden">
        <form onSubmit={handleSubmit}>
          
          {/* Step 1: Student Details */}
          {currentStep === 1 && (
            <div className="p-xl animate-fadeIn">
              <div className="flex flex-col lg:flex-row items-start gap-xl">
                <div className="flex flex-col items-center gap-md self-center lg:self-start">
                  <div className="w-32 h-32 rounded-xl bg-surface-container-high flex flex-col items-center justify-center border-2 border-dashed border-outline text-secondary cursor-pointer hover:bg-surface-container-highest transition-colors">
                    <span className="material-symbols-outlined text-[40px]">add_a_photo</span>
                    <span className="text-[10px] font-bold uppercase mt-sm">Upload Photo</span>
                  </div>
                  <p className="text-[11px] text-secondary text-center w-32">Format: JPG/PNG<br/>Max Size: 2MB</p>
                </div>
                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-lg w-full">
                  <div className="col-span-1 md:col-span-2">
                    <h4 className="font-title-sm text-title-sm text-primary mb-md border-b border-outline-variant pb-sm">Basic Information</h4>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">First Name *</label>
                    <input 
                      required
                      className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md" 
                      placeholder="e.g. John" 
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">Last Name *</label>
                    <input 
                      required
                      className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md" 
                      placeholder="e.g. Doe" 
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">Date of Birth *</label>
                    <input 
                      required
                      className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md" 
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">Gender *</label>
                    <select 
                      className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md"
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                    >
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="col-span-1 md:col-span-2">
                    <h4 className="font-title-sm text-title-sm text-primary mb-md mt-md border-b border-outline-variant pb-sm">Contact & Address</h4>
                  </div>
                  <div className="col-span-1 md:col-span-2 flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">Residential Address *</label>
                    <textarea 
                      required
                      className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md" 
                      placeholder="Street, Building, Apartment No." 
                      rows="2"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">Nationality</label>
                    <input 
                      className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md" 
                      type="text"
                      value={nationality}
                      onChange={(e) => setNationality(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label class="font-label-caps text-label-caps text-secondary">Blood Group</label>
                    <select 
                      className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md"
                      value={bloodGroup}
                      onChange={(e) => setBloodGroup(e.target.value)}
                    >
                      <option>O+</option>
                      <option>A+</option>
                      <option>B+</option>
                      <option>AB+</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Parent Details */}
          {currentStep === 2 && (
            <div className="p-xl animate-fadeIn">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
                <div className="p-lg border border-outline-variant rounded-xl bg-surface-container-low/30">
                  <h4 className="font-title-sm text-title-sm text-primary mb-lg flex items-center gap-sm">
                    <span className="material-symbols-outlined">person</span> Father's Details
                  </h4>
                  <div className="space-y-md">
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-caps text-label-caps text-secondary">Full Name</label>
                      <input 
                        className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md w-full" 
                        type="text"
                        value={fatherName}
                        onChange={(e) => setFatherName(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-caps text-label-caps text-secondary">Occupation</label>
                      <input 
                        className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md w-full" 
                        type="text"
                        value={fatherOccupation}
                        onChange={(e) => setFatherOccupation(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-caps text-label-caps text-secondary">Phone Number</label>
                      <input 
                        className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md w-full" 
                        type="tel"
                        value={fatherPhone}
                        onChange={(e) => setFatherPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="p-lg border border-outline-variant rounded-xl bg-surface-container-low/30">
                  <h4 className="font-title-sm text-title-sm text-primary mb-lg flex items-center gap-sm">
                    <span className="material-symbols-outlined">person_3</span> Mother's Details
                  </h4>
                  <div className="space-y-md">
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-caps text-label-caps text-secondary">Full Name</label>
                      <input 
                        className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md w-full" 
                        type="text"
                        value={motherName}
                        onChange={(e) => setMotherName(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-caps text-label-caps text-secondary">Occupation</label>
                      <input 
                        className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md w-full" 
                        type="text"
                        value={motherOccupation}
                        onChange={(e) => setMotherOccupation(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-col gap-xs">
                      <label className="font-label-caps text-label-caps text-secondary">Phone Number</label>
                      <input 
                        className="rounded-lg border-outline-variant focus:border-primary focus:ring-2 focus:ring-primary/20 p-md w-full" 
                        type="tel"
                        value={motherPhone}
                        onChange={(e) => setMotherPhone(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="col-span-1 lg:col-span-2">
                  <div className="p-lg border border-primary/20 bg-primary/5 rounded-xl">
                    <div className="flex flex-col md:flex-row items-start md:items-center gap-md">
                      <div className="flex items-center gap-sm">
                        <div className="p-sm bg-primary rounded-md text-white">
                          <span className="material-symbols-outlined">emergency</span>
                        </div>
                        <div>
                          <h5 className="font-title-sm text-body-md font-bold">Emergency Contact</h5>
                          <p className="text-secondary text-body-sm">Who should we call if parents are unreachable?</p>
                        </div>
                      </div>
                      <div className="md:ml-auto flex flex-col sm:flex-row gap-md w-full md:w-auto">
                        <input 
                          className="rounded-lg border-outline-variant focus:border-primary p-md w-full sm:w-48" 
                          placeholder="Contact Name" 
                          type="text"
                          value={emergencyName}
                          onChange={(e) => setEmergencyName(e.target.value)}
                        />
                        <input 
                          className="rounded-lg border-outline-variant focus:border-primary p-md w-full sm:w-48" 
                          placeholder="Phone Number" 
                          type="tel"
                          value={emergencyPhone}
                          onChange={(e) => setEmergencyPhone(e.target.value)}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Document Upload */}
          {currentStep === 3 && (
            <div className="p-xl animate-fadeIn">
              <div className="space-y-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  {/* Doc 1 */}
                  <div className="border border-outline-variant rounded-xl p-lg flex items-center justify-between hover:border-primary/50 transition-all cursor-pointer">
                    <div className="flex items-center gap-lg">
                      <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">description</span>
                      </div>
                      <div>
                        <p className="font-bold text-body-md">Birth Certificate</p>
                        <p className="text-body-sm text-secondary">PDF or JPEG (Max 5MB)</p>
                      </div>
                    </div>
                    <button 
                      className="px-md py-2 bg-primary-fixed text-on-primary-fixed font-bold text-body-sm rounded-lg hover:bg-primary-fixed-dim" 
                      type="button"
                      onClick={() => alert("Browse local files")}
                    >
                      Browse
                    </button>
                  </div>
                  {/* Doc 2 */}
                  <div className="border border-outline-variant rounded-xl p-lg flex items-center justify-between hover:border-primary/50 transition-all cursor-pointer">
                    <div className="flex items-center gap-lg">
                      <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">assignment_ind</span>
                      </div>
                      <div>
                        <p className="font-bold text-body-md">Previous School Report</p>
                        <p className="text-body-sm text-secondary">Official stamped document</p>
                      </div>
                    </div>
                    <button 
                      className="px-md py-2 bg-primary-fixed text-on-primary-fixed font-bold text-body-sm rounded-lg hover:bg-primary-fixed-dim" 
                      type="button"
                      onClick={() => alert("Browse local files")}
                    >
                      Browse
                    </button>
                  </div>
                  {/* Doc 3 */}
                  <div className="border border-outline-variant rounded-xl p-lg flex items-center justify-between hover:border-primary/50 transition-all cursor-pointer">
                    <div className="flex items-center gap-lg">
                      <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined">medical_information</span>
                      </div>
                      <div>
                        <p className="font-bold text-body-md">Medical/Vaccination Record</p>
                        <p className="text-body-sm text-secondary">Mandatory for KG - Primary</p>
                      </div>
                    </div>
                    <button 
                      className="px-md py-2 bg-primary-fixed text-on-primary-fixed font-bold text-body-sm rounded-lg hover:bg-primary-fixed-dim" 
                      type="button"
                      onClick={() => alert("Browse local files")}
                    >
                      Browse
                    </button>
                  </div>
                  {/* Doc 4 */}
                  <div className="border border-outline-variant rounded-xl p-lg flex items-center justify-between hover:border-primary/50 transition-all cursor-pointer border-dashed">
                    <div className="flex items-center gap-lg">
                      <div className="w-12 h-12 bg-surface-container rounded-full flex items-center justify-center text-secondary">
                        <span className="material-symbols-outlined">add</span>
                      </div>
                      <div>
                        <p className="font-bold text-body-md">Add Other Documents</p>
                        <p className="text-body-sm text-secondary">ID proofs, visa, etc.</p>
                      </div>
                    </div>
                    <button 
                      className="px-md py-2 text-secondary font-bold text-body-sm rounded-lg" 
                      type="button"
                      onClick={() => alert("Add custom document slot")}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Class Assignment */}
          {currentStep === 4 && (
            <div className="p-xl animate-fadeIn">
              <div className="max-w-2xl mx-auto space-y-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">Academic Year</label>
                    <select 
                      className="rounded-lg border-outline-variant focus:border-primary p-md"
                      value={academicYear}
                      onChange={(e) => setAcademicYear(e.target.value)}
                    >
                      <option>2023-2024</option>
                      <option>2024-2025</option>
                      <option>2025-2026</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">Admission Date</label>
                    <input 
                      className="rounded-lg border-outline-variant focus:border-primary p-md" 
                      type="date"
                      value={admissionDate}
                      onChange={(e) => setAdmissionDate(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">Grade / Standard</label>
                    <select 
                      className="rounded-lg border-outline-variant focus:border-primary p-md"
                      value={grade}
                      onChange={(e) => setGrade(e.target.value)}
                    >
                      <option>Grade 1</option>
                      <option>Grade 2</option>
                      <option>Grade 3</option>
                      <option>Grade 4</option>
                    </select>
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label className="font-label-caps text-label-caps text-secondary">Section / Division</label>
                    <select 
                      className="rounded-lg border-outline-variant focus:border-primary p-md"
                      value={section}
                      onChange={(e) => setSection(e.target.value)}
                    >
                      <option>A (Elite)</option>
                      <option>B (Visionary)</option>
                      <option>C (Creative)</option>
                    </select>
                  </div>
                </div>
                
                <div className="p-lg bg-surface-container rounded-xl">
                  <h5 className="font-title-sm text-body-md font-bold mb-md">Facilities Opt-In</h5>
                  <div className="space-y-sm">
                    <label className="flex items-center gap-md cursor-pointer hover:bg-white/50 p-sm rounded-lg transition-colors">
                      <input 
                        className="rounded border-outline-variant text-primary focus:ring-primary w-5 h-5" 
                        type="checkbox"
                        checked={transportService}
                        onChange={(e) => setTransportService(e.target.checked)}
                      />
                      <span className="material-symbols-outlined text-secondary">directions_bus</span>
                      <span className="flex-1 font-body-md">School Transport Service</span>
                      <span className="text-primary font-bold">+$120/mo</span>
                    </label>
                    <label className="flex items-center gap-md cursor-pointer hover:bg-white/50 p-sm rounded-lg transition-colors">
                      <input 
                        className="rounded border-outline-variant text-primary focus:ring-primary w-5 h-5" 
                        type="checkbox"
                        checked={lunchProgram}
                        onChange={(e) => setLunchProgram(e.target.checked)}
                      />
                      <span className="material-symbols-outlined text-secondary">restaurant</span>
                      <span className="flex-1 font-body-md">Lunch Program</span>
                      <span className="text-primary font-bold">+$85/mo</span>
                    </label>
                    <label className="flex items-center gap-md cursor-pointer hover:bg-white/50 p-sm rounded-lg transition-colors">
                      <input 
                        className="rounded border-outline-variant text-primary focus:ring-primary w-5 h-5" 
                        type="checkbox"
                        checked={hostelAccommodation}
                        onChange={(e) => setHostelAccommodation(e.target.checked)}
                      />
                      <span className="material-symbols-outlined text-secondary">hotel</span>
                      <span className="flex-1 font-body-md">Hostel Accommodation</span>
                      <span className="text-primary font-bold">+$450/mo</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Fee Setup */}
          {currentStep === 5 && (
            <div className="p-xl animate-fadeIn">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
                <div className="col-span-1 lg:col-span-2 space-y-md overflow-x-auto">
                  <table className="w-full border-collapse min-w-[500px]">
                    <thead>
                      <tr className="bg-surface-container-high">
                        <th className="p-md text-left font-label-caps text-secondary rounded-tl-lg">Description</th>
                        <th className="p-md text-right font-label-caps text-secondary">Frequency</th>
                        <th className="p-md text-right font-label-caps text-secondary rounded-tr-lg">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                        <td className="p-md font-body-md">Annual Admission Fee</td>
                        <td className="p-md text-right text-secondary">Once</td>
                        <td className="p-md text-right font-data-tabular">$1,200.00</td>
                      </tr>
                      <tr className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                        <td className="p-md font-body-md">Tuition Fees ({grade})</td>
                        <td className="p-md text-right text-secondary">Monthly</td>
                        <td className="p-md text-right font-data-tabular">${baseTuition.toFixed(2)}</td>
                      </tr>
                      <tr className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                        <td className="p-md font-body-md">Laboratory & Library Fee</td>
                        <td className="p-md text-right text-secondary">Termly</td>
                        <td className="p-md text-right font-data-tabular">${labFee.toFixed(2)}</td>
                      </tr>
                      <tr className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                        <td className="p-md font-body-md">Technology Access Charge</td>
                        <td className="p-md text-right text-secondary">Annual</td>
                        <td className="p-md text-right font-data-tabular">${techFee.toFixed(2)}</td>
                      </tr>
                      {transportService && (
                        <tr className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                          <td className="p-md font-body-md">School Transport Service</td>
                          <td className="p-md text-right text-secondary">Monthly</td>
                          <td className="p-md text-right font-data-tabular">$120.00</td>
                        </tr>
                      )}
                      {lunchProgram && (
                        <tr className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                          <td className="p-md font-body-md">Lunch Program</td>
                          <td className="p-md text-right text-secondary">Monthly</td>
                          <td className="p-md text-right font-data-tabular">$85.00</td>
                        </tr>
                      )}
                      {hostelAccommodation && (
                        <tr className="border-b border-outline-variant hover:bg-surface-container-low transition-colors">
                          <td className="p-md font-body-md">Hostel Accommodation</td>
                          <td className="p-md text-right text-secondary">Monthly</td>
                          <td className="p-md text-right font-data-tabular">$450.00</td>
                        </tr>
                      )}
                    </tbody>
                    <tfoot>
                      <tr className="font-bold text-primary">
                        <td className="p-md text-right" colSpan="2">
                          Estimated Total (Initial) {discountApplied && <span className="text-[11px] text-green-600 block">(10% Code Discount Applied)</span>}
                        </td>
                        <td className="p-md text-right font-data-tabular text-[20px]">${subTotal.toFixed(2)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                
                <div className="col-span-1 p-lg border border-outline-variant rounded-xl flex flex-col gap-lg bg-surface-container-low/30">
                  <h5 className="font-title-sm text-body-md font-bold">Payment Schedule</h5>
                  <div className="space-y-md">
                    <label className="block cursor-pointer">
                      <input 
                        type="radio"
                        name="schedule"
                        className="hidden peer"
                        checked={paymentSchedule === 'Standard (10 Months)'}
                        onChange={() => setPaymentSchedule('Standard (10 Months)')}
                      />
                      <div className="p-md border-2 border-outline-variant rounded-lg peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                        <p className="font-bold text-body-sm">Standard (10 Months)</p>
                        <p className="text-[11px] text-secondary">Installments due by 5th of each month</p>
                      </div>
                    </label>
                    <label className="block cursor-pointer">
                      <input 
                        type="radio"
                        name="schedule"
                        className="hidden peer"
                        checked={paymentSchedule === 'One-Time (Annual)'}
                        onChange={() => setPaymentSchedule('One-Time (Annual)')}
                      />
                      <div className="p-md border-2 border-outline-variant rounded-lg peer-checked:border-primary peer-checked:bg-primary/5 transition-all">
                        <p className="font-bold text-body-sm">One-Time (Annual)</p>
                        <p className="text-[11px] text-primary font-bold">Save 5% on total tuition</p>
                      </div>
                    </label>
                    
                    <div className="flex flex-col gap-xs mt-auto">
                      <label className="font-label-caps text-label-caps text-secondary">Discount Code</label>
                      <div className="flex gap-sm">
                        <input 
                          className="rounded-lg border-outline-variant p-sm flex-1 text-body-sm bg-white" 
                          placeholder="CODE" 
                          type="text"
                          value={discountCode}
                          onChange={(e) => setDiscountCode(e.target.value)}
                        />
                        <button 
                          className="px-md bg-secondary text-white rounded-lg font-bold text-[11px]" 
                          type="button"
                          onClick={handleApplyDiscount}
                        >
                          Apply
                        </button>
                      </div>
                      {discountApplied && <span className="text-[11px] text-green-600 font-semibold mt-1">Code applied successfully!</span>}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 6: Review & ID */}
          {currentStep === 6 && (
            <div className="p-xl animate-fadeIn">
              <div className="flex flex-col items-center gap-xl">
                <div className="w-full max-w-md bg-white border border-outline-variant shadow-xl rounded-2xl overflow-hidden relative">
                  <div className="h-24 bg-primary flex items-center justify-between px-lg">
                    <div className="flex items-center gap-sm">
                      <span className="material-symbols-outlined text-white">school</span>
                      <span className="text-white font-bold text-body-sm">GLOBAL INTERNATIONAL</span>
                    </div>
                    <span className="text-white/60 text-[10px] font-bold">EST. 1995</span>
                  </div>
                  <div className="p-lg flex gap-lg items-start">
                    <div className="w-24 h-24 rounded-lg bg-surface-container overflow-hidden border-2 border-primary-fixed">
                      <img 
                        className="w-full h-full object-cover" 
                        alt="Student profile headshot" 
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgEqs3TEcCeLj8W92rFPl--QKIxdllt7QqN29mGZVa4yuMO3v1bhI-AzA8cnoW2bQkOs4y6tIaJ5LopEL6oxt14gW-vfwPvtCRRM4yipWPr561rtwISKsrnuQs8G9uF_c7fqBPQpOl4e7ieimlfJnzFGoWdhCksMGNpnbkHT46I-9m8s4qZb_M6TAYR2PV7vamqtNCwbDqk3D10z8j89u8cacEIdcMbjCg7jEk_mx151CKDhwsH1NXbujXh-KQ_83rXCOc_dq8MqE"
                      />
                    </div>
                    <div className="flex-1 space-y-base">
                      <h3 className="font-display-lg text-[22px] text-primary">
                        {firstName || lastName ? `${firstName} ${lastName}` : "Student Name"}
                      </h3>
                      <div className="flex justify-between border-b border-outline-variant/30 pb-xs">
                        <span className="text-[10px] font-bold uppercase text-secondary">Student ID</span>
                        <span className="text-[10px] font-bold text-on-surface">GIS/2024/TEMP</span>
                      </div>
                      <div className="flex justify-between border-b border-outline-variant/30 pb-xs">
                        <span className="text-[10px] font-bold uppercase text-secondary">Grade</span>
                        <span className="text-[10px] font-bold text-on-surface">{grade} - {section.split(' ')[0]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[10px] font-bold uppercase text-secondary">DOB</span>
                        <span className="text-[10px] font-bold text-on-surface">{dob ? new Date(dob).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : "01 Jan 2016"}</span>
                      </div>
                    </div>
                  </div>
                  <div className="bg-surface-container p-md flex items-center justify-center">
                    <div className="w-48 h-10 bg-white border border-outline-variant flex items-center justify-center">
                      <div className="flex gap-[1px]">
                        <div className="w-px h-6 bg-black"></div><div className="w-1 h-6 bg-black"></div><div className="w-2 h-6 bg-black"></div><div className="w-[3px] h-6 bg-black"></div>
                        <div className="w-px h-6 bg-black"></div><div className="w-1 h-6 bg-black"></div><div className="w-[1px] h-6 bg-black"></div><div className="w-px h-6 bg-black"></div>
                        <div className="w-2 h-6 bg-black"></div><div className="w-1 h-6 bg-black"></div><div className="w-px h-6 bg-black"></div><div className="w-1 h-6 bg-black"></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="w-full max-w-2xl bg-primary/5 rounded-xl p-lg border border-primary/20">
                  <div className="flex items-start gap-md">
                    <input 
                      required
                      className="mt-1 rounded border-outline-variant text-primary focus:ring-primary" 
                      type="checkbox"
                      checked={certified}
                      onChange={(e) => setCertified(e.target.checked)}
                    />
                    <p className="text-body-sm text-on-surface leading-relaxed select-none">
                      I hereby certify that all information provided is true and correct. I have read the institution's terms and conditions and agree to comply with the school code of conduct and fee policies as outlined in the admission handbook.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action Bar */}
          <div className="border-t border-outline-variant p-lg flex justify-between items-center bg-surface-container-low/50">
            <button 
              type="button"
              className={`px-xl py-2.5 text-secondary font-bold text-body-sm rounded-lg hover:bg-surface-container-highest transition-all flex items-center gap-sm ${currentStep === 1 ? 'invisible' : ''}`} 
              onClick={handlePrev}
            >
              <span className="material-symbols-outlined text-[20px]">arrow_back</span>
              Previous Step
            </button>
            <div className="flex gap-md ml-auto">
              <button 
                className="px-xl py-2.5 text-secondary font-bold text-body-sm rounded-lg hover:bg-surface-container-highest transition-all" 
                type="button"
                onClick={() => alert("Draft Saved Successfully!")}
              >
                Save Draft
              </button>
              {currentStep < totalSteps ? (
                <button 
                  className="px-xl py-2.5 bg-primary text-white font-bold text-body-sm rounded-lg shadow-md hover:bg-primary-container active:scale-95 transition-all flex items-center gap-sm" 
                  type="button"
                  onClick={handleNext}
                >
                  <span>Next: {stepTitles[currentStep]}</span>
                  <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                </button>
              ) : (
                <button 
                  className="px-xl py-2.5 bg-primary text-white font-bold text-body-sm rounded-lg shadow-md hover:bg-primary-container active:scale-95 transition-all flex items-center gap-sm" 
                  type="submit"
                >
                  Finalize & Enroll
                  <span className="material-symbols-outlined text-[20px]">check_circle</span>
                </button>
              )}
            </div>
          </div>

        </form>
      </div>
    </div>
  );
}
