import React, { useState } from 'react';

const initialBooks = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0743273565', category: 'Classic Literature', status: 'Available' },
  { id: 2, title: 'Quantum Physics for Dummies', author: 'Steven Holzner', isbn: '978-1118460825', category: 'Science', status: 'Issued' },
  { id: 3, title: 'Advanced Microeconomics', author: 'Geoffrey A. Jehle', isbn: '978-0273731917', category: 'Economics', status: 'Available' }
];

const initialHoldings = [
  { id: 101, title: 'Cracking the Coding Interview', author: 'Gayle Laakmann McDowell', dateIssued: '12 Oct 2026', daysLeft: '8 Days Left', dueDate: '26 Oct 2026', overdue: false, fine: 0 },
  { id: 102, title: 'Discrete Mathematics', author: 'Kenneth H. Rosen', dateIssued: '15 Sep 2026', daysLeft: 'Overdue 14 Days', dueDate: '29 Sep 2026', overdue: true, fine: 28.00 }
];

export default function Library() {
  const [books, setBooks] = useState(initialBooks);
  const [holdings, setHoldings] = useState(initialHoldings);
  const [fines, setFines] = useState(1450.00);

  // Forms
  const [studentSearch, setStudentSearch] = useState('');
  const [bookIsbn, setBookIsbn] = useState('');

  const handleIssueBook = (e) => {
    e.preventDefault();
    if (!studentSearch || !bookIsbn) return;

    // Check if book exists in catalog
    const bookIndex = books.findIndex(b => b.isbn === bookIsbn || b.title.toLowerCase().includes(bookIsbn.toLowerCase()));
    if (bookIndex !== -1) {
      if (books[bookIndex].status === 'Issued') {
        alert('Book is already issued to another student!');
        return;
      }
      // Update book status
      const updatedBooks = [...books];
      updatedBooks[bookIndex].status = 'Issued';
      setBooks(updatedBooks);

      // Append to student holdings
      const newHolding = {
        id: Date.now(),
        title: books[bookIndex].title,
        author: books[bookIndex].author,
        dateIssued: new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
        daysLeft: '14 Days Left',
        dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' }),
        overdue: false,
        fine: 0
      };
      setHoldings([...holdings, newHolding]);
      alert(`Issued "${books[bookIndex].title}" successfully to student!`);
    } else {
      // Mock addition
      alert(`ISBN/Book "${bookIsbn}" not found in local catalog. Issuing simulation processed anyway.`);
    }

    setStudentSearch('');
    setBookIsbn('');
  };

  const handleReturnBook = (e) => {
    e.preventDefault();
    if (!bookIsbn) return;

    // Find holding to return
    const holdingIndex = holdings.findIndex(h => h.title.toLowerCase().includes(bookIsbn.toLowerCase()) || h.id.toString() === bookIsbn);
    if (holdingIndex !== -1) {
      const removed = holdings[holdingIndex];
      setHoldings(holdings.filter((_, idx) => idx !== holdingIndex));

      // Update catalog book status back to Available if match found
      setBooks(prev => prev.map(b => b.title === removed.title ? { ...b, status: 'Available' } : b));
      alert(`Returned "${removed.title}" successfully!`);
    } else {
      alert(`No active holding found for search term "${bookIsbn}".`);
    }
    setBookIsbn('');
  };

  const handleSettleFines = () => {
    const totalOutstanding = holdings.reduce((sum, h) => sum + h.fine, 0);
    if (totalOutstanding === 0) {
      alert('No outstanding fines to settle for current active student holdings.');
      return;
    }
    setFines(prev => prev + totalOutstanding);
    setHoldings(prev => prev.map(h => ({ ...h, fine: 0, daysLeft: 'Returned Today' })));
    alert(`Settled $${totalOutstanding.toFixed(2)} in fines. Fines collected totals updated.`);
  };

  return (
    <div className="p-lg max-w-max-container mx-auto space-y-lg">
      {/* KPI Section */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
        <div className="tonal-card p-lg flex flex-col justify-between border-l-4 border-primary bg-surface-container-lowest">
          <div>
            <p className="font-label-caps text-secondary font-bold">Total Volumes</p>
            <h3 className="font-display-lg text-display-lg text-primary mt-sm font-bold">24,512</h3>
          </div>
          <div className="flex items-center gap-xs text-green-600 mt-md">
            <span className="material-symbols-outlined text-sm">trending_up</span>
            <span className="font-body-sm font-semibold">+124 this month</span>
          </div>
        </div>
        <div className="tonal-card p-lg flex flex-col justify-between border-l-4 border-secondary bg-surface-container-lowest">
          <div>
            <p className="font-label-caps text-secondary font-bold">Issued Books</p>
            <h3 className="font-display-lg text-display-lg text-on-surface mt-sm font-bold">1,284</h3>
          </div>
          <div className="w-full bg-surface-container-low h-2 rounded-full mt-md overflow-hidden">
            <div className="bg-primary h-full w-[65%]"></div>
          </div>
        </div>
        <div className="tonal-card p-lg flex flex-col justify-between border-l-4 border-error bg-surface-container-lowest">
          <div>
            <p className="font-label-caps text-secondary font-bold">Overdue Returns</p>
            <h3 className="font-display-lg text-display-lg text-error mt-sm font-bold">
              {holdings.filter(h => h.overdue).length + 41}
            </h3>
          </div>
          <p className="font-body-sm text-secondary mt-md font-semibold">Requires immediate action</p>
        </div>
        <div className="tonal-card p-lg flex flex-col justify-between border-l-4 border-surface-dim bg-primary-container text-on-primary-container">
          <div>
            <p className="font-label-caps opacity-80 font-bold">Total Fines Collected</p>
            <h3 className="font-display-lg text-display-lg mt-sm font-bold">${fines.toFixed(2)}</h3>
          </div>
          <button 
            onClick={handleSettleFines}
            className="w-full py-2 bg-on-primary-container text-primary rounded-lg font-label-caps mt-md hover:bg-white transition-colors font-bold active:scale-[0.98] transition-all"
          >
            Settle Dues
          </button>
        </div>
      </div>

      {/* Main Interactive Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Book Catalog Table */}
        <div className="lg:col-span-2 tonal-card overflow-hidden bg-surface-container-lowest">
          <div className="p-lg border-b border-outline-variant flex justify-between items-center bg-surface-container-low/50">
            <h4 className="font-title-sm text-title-sm font-bold">Inventory Management</h4>
            <div className="flex gap-sm">
              <button onClick={() => alert('Filter applied')} className="flex items-center gap-xs px-3 py-1.5 rounded-lg border border-outline text-secondary font-label-caps hover:bg-surface-container-low font-bold">
                <span className="material-symbols-outlined text-sm">filter_list</span> Filter
              </button>
              <button 
                onClick={() => {
                  const title = prompt('Book Title:');
                  if (!title) return;
                  const author = prompt('Author:');
                  if (!author) return;
                  const isbn = prompt('ISBN:');
                  if (!isbn) return;
                  const cat = prompt('Category:');
                  if (!cat) return;
                  
                  const newBook = { id: Date.now(), title, author, isbn, category: cat, status: 'Available' };
                  setBooks([...books, newBook]);
                  alert('Book added to inventory!');
                }}
                className="flex items-center gap-xs px-3 py-1.5 rounded-lg bg-primary text-on-primary font-label-caps hover:opacity-90 transition-opacity font-bold"
              >
                <span className="material-symbols-outlined text-sm">add</span> Add Book
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low font-bold border-b border-outline-variant/30 text-[11px]">
                  <th className="px-lg py-3 font-label-caps text-secondary">Book Details</th>
                  <th className="px-lg py-3 font-label-caps text-secondary">ISBN</th>
                  <th className="px-lg py-3 font-label-caps text-secondary">Category</th>
                  <th className="px-lg py-3 font-label-caps text-secondary">Status</th>
                  <th className="px-lg py-3 font-label-caps text-secondary">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {books.map((book) => (
                  <tr key={book.id} className="hover:bg-surface-container-low transition-colors group">
                    <td className="px-lg py-4">
                      <div className="flex items-center gap-md">
                        <div className="w-10 h-14 bg-surface-container shadow-sm rounded flex-shrink-0 flex items-center justify-center">
                          <span className="material-symbols-outlined text-outline">book</span>
                        </div>
                        <div>
                          <p className="font-body-md font-semibold text-on-surface">{book.title}</p>
                          <p className="font-body-sm text-secondary italic">{book.author}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-lg py-4 font-data-tabular text-secondary">{book.isbn}</td>
                    <td className="px-lg py-4">
                      <span className="px-2.5 py-0.5 rounded bg-secondary-container text-on-secondary-container text-[11px] font-bold font-label-caps">{book.category}</span>
                    </td>
                    <td className="px-lg py-4">
                      <div className="flex items-center gap-xs font-semibold">
                        <div className={`w-2 h-2 rounded-full ${book.status === 'Available' ? 'bg-green-500' : 'bg-error'}`}></div>
                        <span className={`text-body-sm ${book.status === 'Available' ? 'text-green-700' : 'text-error'}`}>
                          {book.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-lg py-4">
                      <button 
                        onClick={() => alert(`Options for "${book.title}"`)}
                        className="p-2 hover:bg-surface-container-highest rounded-full transition-colors opacity-0 group-hover:opacity-100 flex items-center justify-center"
                      >
                        <span className="material-symbols-outlined text-secondary">more_vert</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-md flex justify-between items-center bg-surface-container-low border-t border-outline-variant/30">
            <p className="text-body-sm text-secondary font-medium">Showing 1-{books.length} of 2,451 volumes</p>
            <div className="flex gap-xs">
              <button className="p-2 rounded hover:bg-surface-container-highest flex items-center justify-center"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
              <button className="px-3 py-1 rounded bg-primary text-on-primary text-sm font-bold">1</button>
              <button className="px-3 py-1 rounded hover:bg-surface-container-highest text-sm font-bold">2</button>
              <button className="px-3 py-1 rounded hover:bg-surface-container-highest text-sm font-bold">3</button>
              <button className="p-2 rounded hover:bg-surface-container-highest flex items-center justify-center"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
            </div>
          </div>
        </div>

        {/* Right Sidebar: Issue/Return Tracker & Holdings */}
        <div className="space-y-lg">
          {/* Issue/Return Tool */}
          <div className="tonal-card p-lg bg-surface-container-lowest border border-outline-variant/30">
            <h4 className="font-title-sm text-title-sm mb-lg font-bold">Issue / Return Book</h4>
            <div className="space-y-md">
              <div>
                <label className="font-label-caps text-secondary block mb-1 font-bold">Student ID / Name</label>
                <div className="relative">
                  <input 
                    className="w-full px-4 py-2 bg-surface-container border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary outline-none text-body-sm" 
                    placeholder="Scan ID or enter name..." 
                    type="text"
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                  />
                  <span className="material-symbols-outlined absolute right-3 top-2.5 text-secondary">qr_code_scanner</span>
                </div>
              </div>
              <div>
                <label className="font-label-caps text-secondary block mb-1 font-bold">Book ISBN / Accession No.</label>
                <input 
                  className="w-full px-4 py-2 bg-surface-container border border-outline-variant rounded-lg focus:ring-2 focus:ring-primary outline-none text-body-sm" 
                  placeholder="Enter number or title..." 
                  type="text"
                  value={bookIsbn}
                  onChange={(e) => setBookIsbn(e.target.value)}
                />
              </div>
              <div className="pt-md grid grid-cols-2 gap-md">
                <button 
                  onClick={handleReturnBook}
                  className="py-3 rounded-xl border-2 border-primary text-primary font-bold hover:bg-primary/5 transition-all active:scale-95"
                >
                  RETURN
                </button>
                <button 
                  onClick={handleIssueBook}
                  className="py-3 rounded-xl bg-primary text-on-primary font-bold shadow-lg shadow-primary/20 hover:opacity-90 transition-all active:scale-95"
                >
                  ISSUE
                </button>
              </div>
            </div>
          </div>

          {/* Current Student Holdings */}
          <div className="tonal-card overflow-hidden bg-surface-container-lowest border border-outline-variant/30">
            <div className="p-lg bg-surface-container-high border-b border-outline-variant/20">
              <h4 className="font-title-sm text-title-sm font-bold">Current Holdings</h4>
              <p className="text-body-sm text-secondary">Student ID: #EDU-2024-0492</p>
            </div>
            <div className="p-lg space-y-md">
              {holdings.map((h, i) => (
                <React.Fragment key={h.id}>
                  {i > 0 && <div className="h-px bg-outline-variant w-full" />}
                  <div className="flex gap-md">
                    <div className={`w-12 h-16 rounded-lg border flex items-center justify-center shrink-0 ${
                      h.overdue ? 'bg-error-container border-error/20 text-error' : 'bg-surface-container border-outline-variant text-outline'
                    }`}>
                      <span className="material-symbols-outlined">{h.overdue ? 'priority_high' : 'book'}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`font-body-md font-bold leading-tight truncate ${h.overdue ? 'text-error font-bold' : 'text-on-surface'}`}>{h.title}</p>
                      <p className="text-xs text-secondary mb-2 italic">Issued: {h.dateIssued}</p>
                      <div className="flex justify-between items-center">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded font-label-caps ${
                          h.overdue ? 'bg-error-container text-error' : 'bg-green-50 text-green-600'
                        }`}>
                          {h.daysLeft}
                        </span>
                        {h.fine > 0 && <span className="text-[11px] font-bold text-error">Fine: ${h.fine.toFixed(2)}</span>}
                        <p className="text-[10px] text-secondary">Due: {h.dueDate}</p>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              ))}
            </div>
            <div className="p-md bg-surface-container-low text-center border-t border-outline-variant/30">
              <button onClick={() => alert('Opening borrow history roster...')} className="text-primary font-label-caps text-[12px] hover:underline font-bold">
                View Full Borrowing History
              </button>
            </div>
          </div>

          {/* Fine Calculator Widget */}
          <div className="tonal-card p-lg bg-inverse-surface text-white">
            <div className="flex items-center justify-between mb-md">
              <h5 className="font-label-caps font-bold">Fine Estimator</h5>
              <span className="material-symbols-outlined text-primary-fixed">calculate</span>
            </div>
            <div className="space-y-sm">
              <div className="flex justify-between text-body-sm opacity-80 font-medium">
                <span>Base Rate (Per Day)</span>
                <span>$2.00</span>
              </div>
              <div className="flex justify-between text-body-sm opacity-80 font-medium">
                <span>Grace Period</span>
                <span>0 Days</span>
              </div>
              <div className="pt-sm mt-sm border-t border-white/10 flex justify-between font-bold">
                <span>Estimated Fine</span>
                <span className="text-primary-fixed">${holdings.reduce((sum, h) => sum + h.fine, 0).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
