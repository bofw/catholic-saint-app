import { useState } from 'react';
import { SaintCard } from './components/SaintCard';
import { DatePicker } from './components/DatePicker';
import { getSaintByDate } from './data/saints';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const monthDay = `${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
  const saint = getSaintByDate(monthDay);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f5f5dc] to-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#722f37] to-[#1e3a5f] text-white py-6 shadow-lg">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-serif font-bold">
            Saint of the Day
          </h1>
          <p className="text-[#d4af37] mt-2">
            Discover the lives and teachings of Catholic saints
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <DatePicker selectedDate={selectedDate} onDateChange={setSelectedDate} />

        {saint ? (
          <SaintCard saint={saint} />
        ) : (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-4">🕊️</div>
            <h2 className="text-2xl font-serif text-[#722f37] mb-2">
              No Saint Found
            </h2>
            <p className="text-gray-600">
              We don't have a saint entry for this date yet.
              Try navigating to another day to explore more saints.
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-[#1e3a5f] text-white py-4 mt-auto">
        <div className="container mx-auto px-4 text-center text-sm">
          <p>
            Built with faith and devotion •
            <span className="text-[#d4af37]"> Ad Majorem Dei Gloriam</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
