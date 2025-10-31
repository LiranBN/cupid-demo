'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function DemoSetupPage() {
  const [selectedUser, setSelectedUser] = useState<'user1' | 'user2' | null>(null);
  const router = useRouter();

  const demoUsers = {
    user1: {
      name: "דן כהן",
      age: "28",
      gender: "male",
      interests: "ספורט, בישול, מוזיקה, טכנולוגיה"
    },
    user2: {
      name: "מיכל לוי", 
      age: "25",
      gender: "female",
      interests: "יוגה, קריאה, נסיעות, אמנות"
    }
  };

  const selectUser = (userKey: 'user1' | 'user2') => {
    const user = demoUsers[userKey];
    localStorage.setItem('userProfile', JSON.stringify(user));
    localStorage.setItem('demoUser', userKey);
    setSelectedUser(userKey);
    
    // עובר לדף החיפוש אחרי בחירת המשתמש
    setTimeout(() => {
      router.push('/search');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-2xl w-full">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🎭 הדגמת ספיד דייט
          </h1>
          <p className="text-lg text-gray-600 mb-2">
            בחר איזה משתמש אתה מייצג בהדגמה
          </p>
          <div className="bg-yellow-100 border border-yellow-400 rounded-lg p-3 mt-4">
            <p className="text-sm text-yellow-800">
              📱 <strong>הוראות:</strong> פתח את הכתובת הזאת במחשב השני: 
              <br />
              <code className="bg-yellow-200 px-2 py-1 rounded font-mono">
                http://10.100.102.223:3000/demo
              </code>
            </p>
          </div>
        </div>

        {!selectedUser ? (
          <div className="grid md:grid-cols-2 gap-6">
            {/* משתמש 1 */}
            <div className="border-2 border-blue-300 rounded-lg p-6 hover:border-blue-500 transition-colors cursor-pointer"
                 onClick={() => selectUser('user1')}>
              <div className="text-center">
                <div className="text-6xl mb-4">👨</div>
                <h3 className="text-2xl font-bold text-blue-600 mb-2">דן כהן</h3>
                <p className="text-gray-600 mb-2">בן 28</p>
                <p className="text-sm text-gray-500 mb-4">
                  ספורט, בישול, מוזיקה, טכנולוגיה
                </p>
                <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-colors w-full">
                  אני דן 🙋‍♂️
                </button>
              </div>
            </div>

            {/* משתמש 2 */}
            <div className="border-2 border-pink-300 rounded-lg p-6 hover:border-pink-500 transition-colors cursor-pointer"
                 onClick={() => selectUser('user2')}>
              <div className="text-center">
                <div className="text-6xl mb-4">👩</div>
                <h3 className="text-2xl font-bold text-pink-600 mb-2">מיכל לוי</h3>
                <p className="text-gray-600 mb-2">בת 25</p>
                <p className="text-sm text-gray-500 mb-4">
                  יוגה, קריאה, נסיעות, אמנות
                </p>
                <button className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600 transition-colors w-full">
                  אני מיכל 🙋‍♀️
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center">
            <div className="text-6xl mb-4">✅</div>
            <h2 className="text-2xl font-bold text-green-600 mb-4">
              נבחר: {demoUsers[selectedUser].name}
            </h2>
            <p className="text-gray-600">עובר לחיפוש...</p>
          </div>
        )}

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            💡 כל מחשב צריך לבחור משתמש שונה
          </p>
        </div>
      </div>
    </div>
  );
}
