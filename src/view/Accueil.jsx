// Accueil.jsx
import React from 'react';
import { Link } from 'react-router-dom';

function Accueil({ onSelectGame }) {

  // const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center p-4">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 transform hover:scale-105 transition-transform duration-300">
          {/* En-tête avec animation */}
          <div className="text-center mb-8">
            <div className="flex justify-center gap-4 mb-4">
              <span className="text-6xl animate-bounce">🌍</span>
              <span className="text-6xl animate-pulse">🎮</span>
              <span className="text-6xl animate-bounce">🦁</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              Bienvenue sur le Jeu de Devinette !
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-700 mb-6">
              Un jeu amusant pour apprendre les drapeaux et les animaux !
            </p>
            
            <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 rounded-r-lg mb-6">
              <p className="text-lg text-gray-800">
                <span className="font-bold">✨ Comment jouer :</span> Devine le nom, gagne des points, 
                mais attention... après 3 erreurs, tu recommences !
              </p>
            </div>
          </div>

          {/* Cartes de jeu */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Carte Drapeaux */}
            <div className="bg-gradient-to-br from-blue-400 to-blue-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-center">
                <div className="text-7xl mb-4">🌍🏁</div>
                <h2 className="text-3xl font-bold text-white mb-3">
                  Drapeaux du Monde
                </h2>
                <p className="text-white text-lg mb-4 opacity-90">
                  Apprends à reconnaître les drapeaux des pays du monde entier !
                </p>
                <div className="flex justify-center gap-2 mb-4">
                  <span className="text-3xl">🇫🇷</span>
                  <span className="text-3xl">🇯🇵</span>
                  <span className="text-3xl">🇧🇷</span>
                  <span className="text-3xl">🇨🇦</span>
                </div>

                <Link to={'/drapeau'}>Jouer aux Drapeaux 🎯</Link>
                <button 
                  onClick={() => onSelectGame('flags')}
                  className="bg-white text-blue-600 font-bold py-3 px-8 rounded-full text-xl hover:bg-yellow-300 hover:text-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Jouer aux Drapeaux 🎯
                </button>
              </div>
            </div>

            {/* Carte Animaux */}
            <div className="bg-gradient-to-br from-green-400 to-green-600 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="text-center">
                <div className="text-7xl mb-4">🦁🐘🦒</div>
                <h2 className="text-3xl font-bold text-white mb-3">
                  Animaux Sauvages
                </h2>
                <p className="text-white text-lg mb-4 opacity-90">
                  Découvre les animaux et apprends leurs noms en t'amusant !
                </p>
                <div className="flex justify-center gap-2 mb-4">
                  <span className="text-3xl">🦁</span>
                  <span className="text-3xl">🐘</span>
                  <span className="text-3xl">🦒</span>
                  <span className="text-3xl">🐬</span>
                </div>
                <button 
                  onClick={() => onSelectGame('animals')}
                  className="bg-white text-green-600 font-bold py-3 px-8 rounded-full text-xl hover:bg-yellow-300 hover:text-green-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  Jouer aux Animaux 🎯
                </button>
              </div>
            </div>
          </div>

          {/* Statistiques ou message encourageant */}
          <div className="mt-8 text-center">
            <div className="inline-block bg-purple-100 rounded-full px-6 py-3">
              <p className="text-purple-800 text-lg">
                <span className="font-bold">🌟 Astuce :</span> Plus tu joues, plus tu apprends !
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Accueil;