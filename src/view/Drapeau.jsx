// Drapeau.jsx
import React, { useState, useEffect } from 'react';

function Drapeau() {
  const [currentFlag, setCurrentFlag] = useState(null);
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [errors, setErrors] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [usedFlags, setUsedFlags] = useState([]);

  // Base de données des drapeaux avec les noms en français
  const flagsData = [
    { id: 1, name: 'france', image: '🇫🇷', displayName: 'France', continent: 'Europe' },
    { id: 2, name: 'espagne', image: '🇪🇸', displayName: 'Espagne', continent: 'Europe' },
    { id: 3, name: 'italie', image: '🇮🇹', displayName: 'Italie', continent: 'Europe' },
    { id: 4, name: 'allemagne', image: '🇩🇪', displayName: 'Allemagne', continent: 'Europe' },
    { id: 5, name: 'royaume-uni', image: '🇬🇧', displayName: 'Royaume-Uni', continent: 'Europe' },
    { id: 6, name: 'etats-unis', image: '🇺🇸', displayName: 'États-Unis', continent: 'Amérique' },
    { id: 7, name: 'japon', image: '🇯🇵', displayName: 'Japon', continent: 'Asie' },
    { id: 8, name: 'canada', image: '🇨🇦', displayName: 'Canada', continent: 'Amérique' },
    { id: 9, name: 'bresil', image: '🇧🇷', displayName: 'Brésil', continent: 'Amérique' },
    { id: 10, name: 'australie', image: '🇦🇺', displayName: 'Australie', continent: 'Océanie' },
    { id: 11, name: 'chine', image: '🇨🇳', displayName: 'Chine', continent: 'Asie' },
    { id: 12, name: 'inde', image: '🇮🇳', displayName: 'Inde', continent: 'Asie' },
    { id: 13, name: 'mexique', image: '🇲🇽', displayName: 'Mexique', continent: 'Amérique' },
    { id: 14, name: 'portugal', image: '🇵🇹', displayName: 'Portugal', continent: 'Europe' },
    { id: 15, name: 'coree-du-sud', image: '🇰🇷', displayName: 'Corée du Sud', continent: 'Asie' }
  ];

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setErrors(0);
    setUsedFlags([]);
    setGameOver(false);
    selectRandomFlag([]);
  };

  const selectRandomFlag = (currentUsed) => {
    const availableFlags = flagsData.filter(flag => !currentUsed.includes(flag.id));
    
    if (availableFlags.length === 0) {
      // Tous les drapeaux ont été utilisés - Victoire !
      setGameOver(true);
      setFeedback('🎉 FÉLICITATIONS ! Tu as deviné tous les drapeaux ! 🎉');
      return;
    }
    
    const randomFlag = availableFlags[Math.floor(Math.random() * availableFlags.length)];
    setCurrentFlag(randomFlag);
    return randomFlag.id;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!userInput.trim()) return;
    
    const normalizedInput = userInput.trim().toLowerCase();
    const normalizedCorrect = currentFlag.name.toLowerCase();
    
    // Accepter les variations courantes
    const acceptedAnswers = [
      currentFlag.name.toLowerCase(),
      currentFlag.displayName.toLowerCase(),
      // Ajouter des variantes si nécessaire
    ];
    
    if (acceptedAnswers.includes(normalizedInput)) {
      // Bonne réponse
      const newScore = score + 1;
      setScore(newScore);
      setFeedback(`🌟 Bravo ! C'est le drapeau de ${currentFlag.displayName} ! 🌟`);
      setShowResult(true);
      
      const newUsedFlags = [...usedFlags, currentFlag.id];
      setUsedFlags(newUsedFlags);
      
      setTimeout(() => {
        const nextFlagId = selectRandomFlag(newUsedFlags);
        if (nextFlagId) {
          setUserInput('');
          setFeedback('');
          setShowResult(false);
        }
      }, 2000);
      
    } else {
      // Mauvaise réponse
      const newErrors = errors + 1;
      setErrors(newErrors);
      
      if (newErrors >= 3) {
        // Game over
        setFeedback(`😢 Oh non ! C'était le drapeau de ${currentFlag.displayName}. Tu as fait 3 erreurs. On recommence ! 😢`);
        setShowResult(true);
        
        setTimeout(() => {
          startGame();
          setUserInput('');
          setFeedback('');
          setShowResult(false);
        }, 3000);
      } else {
        // Donner un indice
        const hint = getFlagHint(currentFlag);
        setFeedback(`❌ Ce n'est pas ça... ${hint} (${3 - newErrors} chance${3 - newErrors > 1 ? 's' : ''} restante${3 - newErrors > 1 ? 's' : ''})`);
        setShowResult(true);
        
        setTimeout(() => {
          setShowResult(false);
          setUserInput('');
        }, 3000);
      }
    }
  };

  const getFlagHint = (flag) => {
    const firstLetter = flag.displayName.charAt(0);
    const length = flag.displayName.length;
    const continent = flag.continent;
    
    const hints = [
      `Le nom commence par la lettre "${firstLetter}"`,
      `Le pays a ${length} lettres`,
      `Ce pays se trouve en ${continent}`,
    ];
    
    // Retourner un indice aléatoire parmi ceux disponibles
    return hints[Math.floor(Math.random() * hints.length)];
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !gameStarted) {
      startGame();
    }
  };

  // Écran d'accueil du jeu
  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl w-full text-center">
          <div className="mb-8">
            <div className="text-8xl mb-4">🌍🏁</div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-4">
              Devine les Drapeaux !
            </h1>
            <p className="text-xl text-gray-600 mb-6">
              Apprends à reconnaître les drapeaux des pays du monde entier
            </p>
          </div>
          
          <div className="bg-blue-50 rounded-2xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-blue-800 mb-4">📋 Règles du jeu :</h2>
            <ul className="text-left space-y-3">
              <li className="flex items-start">
                <span className="text-2xl mr-3">✅</span>
                <span>Écris le nom du pays correspondant au drapeau</span>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-3">⭐</span>
                <span>Gagne 1 point par bonne réponse</span>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-3">❌</span>
                <span>Après 3 erreurs, le jeu recommence</span>
              </li>
              <li className="flex items-start">
                <span className="text-2xl mr-3">💡</span>
                <span>Des indices t'aideront si tu te trompes</span>
              </li>
            </ul>
          </div>
          
          <div className="flex justify-center gap-4 mb-8">
            <span className="text-4xl">🇫🇷</span>
            <span className="text-4xl">🇯🇵</span>
            <span className="text-4xl">🇧🇷</span>
            <span className="text-4xl">🇨🇦</span>
            <span className="text-4xl">🇩🇪</span>
          </div>
          
          <button
            onClick={startGame}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-4 px-12 rounded-full text-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Commencer le Jeu ! 🎮
          </button>
        </div>
      </div>
    );
  }

  // Écran de jeu
  if (!currentFlag) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-3xl w-full">
        {/* Barre de statistiques */}
        <div className="flex justify-between items-center mb-8 bg-gray-50 rounded-2xl p-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏆</span>
            <div>
              <div className="text-sm text-gray-600">Score</div>
              <div className="text-2xl font-bold text-green-600">{score}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-2xl">❤️</span>
            <div>
              <div className="text-sm text-gray-600">Vies restantes</div>
              <div className="text-2xl font-bold text-red-600">{3 - errors}</div>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <span className="text-2xl">📊</span>
            <div>
              <div className="text-sm text-gray-600">Erreurs</div>
              <div className="text-2xl font-bold text-orange-600">{errors}/3</div>
            </div>
          </div>
        </div>

        {/* Zone de jeu */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Quel pays a ce drapeau ?
          </h2>
          
          <div className="bg-gradient-to-br from-gray-100 to-blue-50 rounded-2xl p-12 mb-8 shadow-inner">
            <div className="text-[180px] md:text-[200px] leading-none filter drop-shadow-lg">
              {currentFlag.image}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Écris le nom du pays..."
                className="w-full px-6 py-4 text-xl border-3 border-gray-300 rounded-xl focus:border-blue-500 focus:outline-none transition-colors"
                disabled={showResult}
                autoFocus
                autoComplete="off"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-2xl">
                ✍️
              </span>
            </div>
            
            <button
              type="submit"
              disabled={showResult || !userInput.trim()}
              className="w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-bold py-4 px-8 rounded-xl text-xl hover:from-blue-600 hover:to-indigo-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
            >
              Vérifier ma réponse ✓
            </button>
          </form>

          {/* Zone de feedback */}
          {feedback && (
            <div className={`mt-6 p-6 rounded-2xl text-lg font-semibold animate-bounce ${
              feedback.includes('Bravo') || feedback.includes('FÉLICITATIONS')
                ? 'bg-green-100 text-green-800 border-2 border-green-300'
                : 'bg-orange-100 text-orange-800 border-2 border-orange-300'
            }`}>
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl">
                  {feedback.includes('Bravo') || feedback.includes('FÉLICITATIONS') ? '🎉' : '💡'}
                </span>
                <span>{feedback}</span>
              </div>
            </div>
          )}
        </div>

        {/* Suggestions d'aide */}
        {!showResult && errors > 0 && (
          <div className="mt-4 text-center text-gray-500 text-sm">
            <p>💡 Conseil : Pense aux différentes parties du monde !</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Drapeau;