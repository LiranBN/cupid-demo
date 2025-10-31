'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface UserProfile {
  name: string;
  age: string;
  gender: string;
  interests: string;
}

const mockUsers: UserProfile[] = [
  { name: "שרה", age: "25", gender: "female", interests: "קריאה, יוגה, נסיעות" },
  { name: "דן", age: "28", gender: "male", interests: "ספורט, בישול, מוזיקה" },
  { name: "מיכל", age: "30", gender: "female", interests: "אמנות, תיאטרון, צילום" },
  { name: "יונתן", age: "26", gender: "male", interests: "טכנולוגיה, גיימינג, טיולים" },
  { name: "נועה", age: "24", gender: "female", interests: "ריקוד, קולנוע, קפה" },
];

export default function SearchPage() {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [foundMatch, setFoundMatch] = useState<UserProfile | null>(null);
  const router = useRouter();

  useEffect(() => {
    const profile = localStorage.getItem('userProfile');
    if (!profile) {
      router.push('/login');
      return;
    }
    setUserProfile(JSON.parse(profile));
  }, [router]);


  const searchForMatch = () => {
    setIsSearching(true);
    setFoundMatch(null);

    // בדיקה אם זו הדגמה
    const demoUser = localStorage.getItem('demoUser');
    
    setTimeout(() => {
      if (demoUser) {
        // הדגמה - התאמה בין דן למיכל
        const matchUser = demoUser === 'user1' ? {
          name: "מיכל לוי",
          age: "25", 
          gender: "female",
          interests: "יוגה, קריאה, נסיעות, אמנות"
        } : {
          name: "דן כהן",
          age: "28",
          gender: "male", 
          interests: "ספורט, בישול, מוזיקה, טכנולוגיה"
        };
        setFoundMatch(matchUser);
      } else {
        // חיפוש רגיל
        const availableUsers = mockUsers.filter(user => 
          user.gender !== userProfile?.gender
        );
        const randomMatch = availableUsers[Math.floor(Math.random() * availableUsers.length)];
        setFoundMatch(randomMatch);
      }
      setIsSearching(false);
    }, 3000); // 3 שניות כדי לראות את האנימציה
  };

  const startVideoChat = () => {
    if (foundMatch) {
      localStorage.setItem('currentMatch', JSON.stringify(foundMatch));
      router.push('/chat');
    }
  };

  if (!userProfile) {
    return <div>טוען...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-400 to-pink-400 p-4">
      <div className="max-w-md mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-2xl font-bold text-center mb-4 text-gray-800">
            🔍 חיפוש פרטנר
          </h1>
          {typeof window !== 'undefined' && localStorage.getItem('demoUser') && (
            <div className="bg-blue-100 border border-blue-400 rounded-lg p-3 mb-4">
              <p className="text-sm text-blue-800 text-center">
                🎭 <strong>מצב הדגמה:</strong> המערכת תמצא את הפרטנר השני מהמחשב האחר
              </p>
            </div>
          )}
          <div className="text-center">
            <h2 className="text-lg font-semibold">שלום {userProfile.name}!</h2>
            <p className="text-gray-600">בן/בת {userProfile.age}</p>
            <p className="text-sm text-gray-500 mt-2">{userProfile.interests}</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          {!isSearching && !foundMatch && (
            <div className="text-center">
              <p className="mb-4 text-gray-700">מוכן לפגוש מישהו חדש?</p>
              <button
                onClick={searchForMatch}
                className="bg-purple-500 text-white px-6 py-3 rounded-lg hover:bg-purple-600 transition duration-200 font-medium"
              >
                התחל חיפוש 💫
              </button>
            </div>
          )}

          {isSearching && (
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
              <p className="text-gray-700">מחפש את ההתאמה המושלמת בשבילך...</p>
            </div>
          )}

          {foundMatch && (
            <div className="text-center">
              <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-4 rounded-lg mb-4">
                <h3 className="text-xl font-bold mb-2">✨ נמצאה התאמה!</h3>
                <div className="text-lg font-semibold">{foundMatch.name}</div>
                <div className="text-gray-600">בן/בת {foundMatch.age}</div>
                <div className="text-sm text-gray-500 mt-2">{foundMatch.interests}</div>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={startVideoChat}
                  className="w-full bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition duration-200 font-medium"
                >
                  התחל שיחת וידאו 📹
                </button>
                
                <button
                  onClick={searchForMatch}
                  className="w-full bg-gray-500 text-white py-2 px-4 rounded-lg hover:bg-gray-600 transition duration-200"
                >
                  חפש שוב 🔄
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
