import { useNavigate } from 'react-router-dom';

const SAMPLE_REFLECTIONS = [
  {
    id: 1,
    date: 'March 15, 2026',
    icon: 'sentiment_calm',
    title: 'Feeling Grounded',
    excerpt: '"Today we talked about finding peace in small moments..."',
  },
  {
    id: 2,
    date: 'March 12, 2026',
    icon: 'sentiment_content',
    title: 'Processing Change',
    excerpt: '"We explored how transitions can feel both scary and exciting..."',
  },
  {
    id: 3,
    date: 'March 9, 2026',
    icon: 'favorite',
    title: 'A Moment of Courage',
    excerpt: '"You opened up about something you\'ve been holding for a long time..."',
  },
];

export default function ReflectionsScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F5EBDD] px-8 py-12">
      <div className="max-w-4xl mx-auto">
        {/* Header row */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-[#3A4F7A] text-4xl font-black">Your Reflections</h2>
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-[#3A4F7A]/70 hover:text-[#3A4F7A] font-bold transition-colors"
          >
            <span className="material-symbols-outlined text-xl">home</span>
            Home
          </button>
        </div>

        <div className="grid gap-6">
          {SAMPLE_REFLECTIONS.map((item) => (
            <div
              key={item.id}
              className="bg-white/40 border border-white/60 p-8 rounded-[24px] shadow-sm hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex justify-between items-start mb-4">
                <span className="text-[#3A4F7A]/60 font-bold uppercase tracking-widest text-xs">
                  {item.date}
                </span>
                <span className="material-symbols-outlined text-[#3A4F7A]">{item.icon}</span>
              </div>
              <h3 className="text-[#3A4F7A] text-2xl font-bold mb-2">{item.title}</h3>
              <p className="text-[#5A5A5A] leading-relaxed italic">{item.excerpt}</p>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/welcome')}
          className="mt-10 w-full bg-[#3A4F7A] text-white py-5 rounded-[24px] text-xl font-bold shadow-xl hover:brightness-110 transition-all"
        >
          Start a New Session
        </button>
      </div>
    </div>
  );
}
