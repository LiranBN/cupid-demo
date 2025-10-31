'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface UserProfile {
  name: string;
  age: string;
  gender: string;
  interests: string;
}

export default function DecisionPage() {
  const [currentMatch, setCurrentMatch] = useState<UserProfile | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [decision, setDecision] = useState<'like' | 'pass' | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isMatch, setIsMatch] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const profile = localStorage.getItem('userProfile');
    const match = localStorage.getItem('currentMatch');
    
    if (!profile || !match) {
      router.push('/search');
      return;
    }
    
    setUserProfile(JSON.parse(profile));
    setCurrentMatch(JSON.parse(match));
  }, [router]);

  const makeDecision = (choice: 'like' | 'pass') => {
    setDecision(choice);
    
    // סימולציה של תוצאה - סיכוי של 70% למחב אם בחרנו like
    if (choice === 'like') {
      const randomMatch = Math.random() > 0.3; // 70% סיכוי למח
      setIsMatch(randomMatch);
    }
    
    setShowResult(true);
  };

  const searchAgain = () => {
    localStorage.removeItem('currentMatch');
    router.push('/search');
  };

  const startNewChat = () => {
    // במקרה של match, אפשר להתחיל שיחה חדשה
    router.push('/search');
  };

  if (!currentMatch || !userProfile) {
    return <div>טוען...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 p-4">
      <div className="max-w-md mx-auto">
        {!showResult ? (
          <div className="bg-white rounded-lg shadow-xl p-6">
            <h1 className="text-2xl font-bold text-center mb-6 text-gray-800">
              💭 מה חשבת?
            </h1>
            
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-300 to-purple-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">👤</span>
              </div>
              <h2 className="text-xl font-semibold">{currentMatch.name}</h2>
              <p className="text-gray-600">בן/בת {currentMatch.age}</p>
              <p className="text-sm text-gray-500 mt-2">{currentMatch.interests}</p>
            </div>

            <div className="space-y-4">
              <p className="text-center text-gray-700 mb-6">
                האם היית רוצה לפגוש את {currentMatch.name} שוב?
              </p>
              
              <div className="flex space-x-4">
                <button
                  onClick={() => makeDecision('pass')}
                  className="flex-1 bg-gray-500 text-white py-3 px-4 rounded-lg hover:bg-gray-600 transition duration-200 font-medium flex items-center justify-center"
                >
                  <span className="mr-2">👎</span>
                  לא מתאים
                </button>
                
                <button
                  onClick={() => makeDecision('like')}
                  className="flex-1 bg-pink-500 text-white py-3 px-4 rounded-lg hover:bg-pink-600 transition duration-200 font-medium flex items-center justify-center"
                >
                  <span className="mr-2">💕</span>
                  מעוניין!
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-xl p-6">
            {decision === 'pass' ? (
              <div className="text-center">
                <div className="text-6xl mb-4">👋</div>
                <h2 className="text-2xl font-bold mb-4 text-gray-800">לא נורא!</h2>
                <p className="text-gray-600 mb-6">
                  לא כל פגישה מובילה למשהו, זה חלק מהתהליך. 
                  בואו נמצא לך מישהו אחר!
                </p>
                <button
                  onClick={searchAgain}
                  className="bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition duration-200 font-medium"
                >
                  חפש שוב 🔍
                </button>
              </div>
            ) : isMatch ? (
              <div className="text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h2 className="text-2xl font-bold mb-4 text-pink-600">זה מצ&apos;!</h2>
                <p className="text-gray-700 mb-2">
                  גם {currentMatch.name} מעוניין/ת לפגוש אותך שוב!
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  אפשר להחליף פרטי קשר ולתאם פגישה נוספת 💕
                </p>
                
                <div className="space-y-3">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <p className="text-sm text-green-800">
                      📱 פרטי קשר זמינים בהודעה פרטית
                    </p>
                  </div>
                  
                  <button
                    onClick={startNewChat}
                    className="w-full bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition duration-200 font-medium"
                  >
                    מעולה! חפש עוד 💫
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <div className="text-6xl mb-4">😔</div>
                <h2 className="text-2xl font-bold mb-4 text-gray-700">לא הפעם</h2>
                <p className="text-gray-600 mb-6">
                  {currentMatch.name} החליט/ה לא להמשיך הלאה הפעם.
                  אל תתייאש, יש עוד הרבה דגים בים!
                </p>
                <button
                  onClick={searchAgain}
                  className="bg-blue-500 text-white py-3 px-6 rounded-lg hover:bg-blue-600 transition duration-200 font-medium"
                >
                  חפש שוב 🔍
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
