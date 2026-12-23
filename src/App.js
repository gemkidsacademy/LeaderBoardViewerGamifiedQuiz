// Teachers see the leaderboard in the exam site, behind their own login.
// This address only sends old links and bookmarks there.
export const EXAM_SITE_URL = "https://exam.gemkidsacademy.com.au/";

export default function App() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center space-y-4">
        <h1 className="text-xl font-semibold">The leaderboard has moved</h1>
        <p>
          Log in to the exam site with your teacher login, then open the
          Leaderboard tab.
        </p>
        <a
          href={EXAM_SITE_URL}
          className="block w-full p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
        >
          Go to the exam site
        </a>
      </div>
    </main>
  );
}
