'use client';

import Link from 'next/link';

export default function DemoInstructionsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-r from-green-400 to-blue-500 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
            🎭 הוראות הדגמה - ספיד דייט
          </h1>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* מחשב 1 */}
            <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-blue-600 mb-4 flex items-center">
                💻 מחשב ראשון
              </h2>
              <ol className="space-y-3 text-lg">
                <li className="flex items-start">
                  <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">1</span>
                  <span>גש לכתובת: <code className="bg-gray-200 px-2 py-1 rounded">localhost:3001/demo</code></span>
                </li>
                <li className="flex items-start">
                  <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">2</span>
                  <span>בחר <strong>&quot;אני דן&quot;</strong> (המשתמש הגברי)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">3</span>
                  <span>עבור לחיפוש ולחץ "התחל חיפוש"</span>
                </li>
              </ol>
            </div>

            {/* מחשב 2 */}
            <div className="bg-pink-50 border-2 border-pink-300 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-pink-600 mb-4 flex items-center">
                💻 מחשב שני
              </h2>
              <ol className="space-y-3 text-lg">
                <li className="flex items-start">
                  <span className="bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">1</span>
                  <span>גש לכתובת: <code className="bg-gray-200 px-2 py-1 rounded">10.100.102.223:3001/demo</code></span>
                </li>
                <li className="flex items-start">
                  <span className="bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">2</span>
                  <span>בחר <strong>"אני מיכל"</strong> (המשתמשת הנשית)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-pink-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-3 mt-1">3</span>
                  <span>עבור לחיפוש ולחץ "התחל חיפוש"</span>
                </li>
              </ol>
            </div>
          </div>

          {/* זרימת ההדגמה */}
          <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-yellow-700 mb-4">📋 זרימת ההדגמה</h2>
            <div className="space-y-4">
              <div className="flex items-center">
                <span className="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">1</span>
                <span className="text-lg"><strong>בחירת פרופיל:</strong> כל מחשב בוחר משתמש שונה</span>
              </div>
              <div className="flex items-center">
                <span className="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">2</span>
                <span className="text-lg"><strong>חיפוש:</strong> המערכת תתאים ביניהם אוטומטית</span>
              </div>
              <div className="flex items-center">
                <span className="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">3</span>
                <span className="text-lg"><strong>שיחת וידאו:</strong> שני המחשבים יכנסו לשיחה</span>
              </div>
              <div className="flex items-center">
                <span className="bg-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold mr-4">4</span>
                <span className="text-lg"><strong>החלטה:</strong> כל אחד יכול לבחור "מצ'" או "לא מתאים"</span>
              </div>
            </div>
          </div>

          {/* הערות חשובות */}
          <div className="bg-red-50 border-2 border-red-300 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-red-600 mb-4">⚠️ הערות חשובות</h2>
            <ul className="space-y-2 text-lg">
              <li>• וודא ששני המחשבים מחוברים לאותה רשת WiFi</li>
              <li>• <strong>מצלמה אמיתית:</strong> תעבוד רק במחשב עם localhost (המחשב הראשי)</li>
              <li>• <strong>מחשב שני (דרך רשת):</strong> יעבוד במצב סימולציה אוטומטי</li>
              <li>• כל מחשב צריך לבחור משתמש שונה!</li>
              <li>• אם יש בעיה, רענן את הדף ונסה שוב</li>
            </ul>
          </div>

          {/* הסבר על מצלמות */}
          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">📹 איך המצלמות עובדות</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded border border-blue-200">
                <h3 className="font-bold text-green-600 mb-2">💻 מחשב ראשי (localhost)</h3>
                <ul className="space-y-1 text-sm">
                  <li>✅ מצלמה אמיתית תעבוד</li>
                  <li>✅ תוכל לראות את עצמך בווידאו</li>
                  <li>✅ המצלמה תפתח אוטומטית</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded border border-blue-200">
                <h3 className="font-bold text-purple-600 mb-2">🌐 מחשב שני (דרך רשת)</h3>
                <ul className="space-y-1 text-sm">
                  <li>🎭 מצב סימולציה אוטומטי</li>
                  <li>🎨 דמות מצוירת במקום וידאו</li>
                  <li>✨ עדיין מציג את השם והפרטים</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 p-3 bg-yellow-100 border border-yellow-300 rounded">
              <p className="text-sm text-yellow-800">
                <strong>למה ככה?</strong> דפדפנים מאפשרים גישה למצלמה רק דרך HTTPS או localhost מסיבות אבטחה.
                בהדגמה זה לא משנה - תוכל לראות את כל התהליך!
              </p>
            </div>
          </div>

          {/* הוראות פתרון בעיות מצלמה */}
          <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-6 mb-8">
            <h2 className="text-2xl font-bold text-blue-600 mb-4">🔧 פתרון בעיות מצלמה</h2>
            <div className="space-y-3">
              <div className="bg-white p-3 rounded border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-2">Chrome/Edge:</h3>
                <p>לחץ על סמל המנעול/מצלמה בסרגל הכתובות ← בחר &quot;אפשר&quot; למצלמה ומיקרופון ← רענן</p>
              </div>
              <div className="bg-white p-3 rounded border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-2">Firefox:</h3>
                <p>לחץ על סמל המצלמה בסרגל הכתובות ← הסר חסימה ← רענן את הדף</p>
              </div>
              <div className="bg-white p-3 rounded border border-blue-200">
                <h3 className="font-semibold text-blue-800 mb-2">אם כלום לא עוזר:</h3>
                <p>פשוט לחץ על כפתור <strong>&quot;מצב הדגמה&quot;</strong> בדף השיחה וההדגמה תמשיך ללא מצלמה אמיתית</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center space-x-4">
            <Link 
              href="/demo"
              className="bg-green-500 text-white px-8 py-3 rounded-lg hover:bg-green-600 transition-colors text-lg font-semibold"
            >
              🚀 התחל הדגמה
            </Link>
            <Link 
              href="/"
              className="bg-gray-500 text-white px-8 py-3 rounded-lg hover:bg-gray-600 transition-colors text-lg font-semibold"
            >
              🏠 חזור לדף הבית
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
