import React, { useState } from "react";
import {
  Dices,
  Sparkles,
  Heart,
  Baby,
  Briefcase,
  GraduationCap,
  Users,
  Flame,
  RotateCcw,
} from "lucide-react";

// Configuration des thèmes avec couleurs et icônes
const THEMES = {
  1: {
    title: "Enfance",
    description: "Tu vas demander à ton ami un sujet à propos de son enfance.",
    icon: Baby,
    color: "from-amber-500 to-orange-500",
    bgLight: "bg-amber-50",
    borderColor: "border-amber-200",
    textColor: "text-amber-700",
  },
  2: {
    title: "Amour",
    description: "Tu vas poser une question à ton ami sur l'amour",
    icon: Heart,
    color: "from-rose-500 to-pink-600",
    bgLight: "bg-rose-50",
    borderColor: "border-rose-200",
    textColor: "text-rose-700",
  },
  3: {
    title: "Crush",
    description:
      "Demande à celui qui est vaincu un sujet à propos de son crush.",
    icon: Flame,
    color: "from-purple-500 to-indigo-600",
    bgLight: "bg-purple-50",
    borderColor: "border-purple-200",
    textColor: "text-purple-700",
  },
  4: {
    title: "Travail",
    description:
      "Poses une question que ton ami/amie va répondre à propos de son boulot.",
    icon: Briefcase,
    color: "from-blue-500 to-cyan-600",
    bgLight: "bg-blue-50",
    borderColor: "border-blue-200",
    textColor: "text-blue-700",
  },
  5: {
    title: "Étude",
    description: "Enquête-lui ce que tu veux savoir pendant son étude.",
    icon: GraduationCap,
    color: "from-emerald-500 to-teal-600",
    bgLight: "bg-emerald-50",
    borderColor: "border-emerald-200",
    textColor: "text-emerald-700",
  },
  6: {
    title: "Famille",
    description: "Qu'est-ce que tu veux savoir sur sa famille?",
    icon: Users,
    color: "from-red-500 to-rose-600",
    bgLight: "bg-red-50",
    borderColor: "border-red-200",
    textColor: "text-red-700",
  },
};

export default function App() {
  const [diceValue, setDiceValue] = useState(null);
  const [isRolling, setIsRolling] = useState(false);
  const [history, setHistory] = useState([]);

  const rollDice = () => {
    if (isRolling) return;
    setIsRolling(true);

    // Animation de roulement (changement rapide de valeurs)
    let rollCount = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rollCount++;

      if (rollCount > 12) {
        clearInterval(interval);
        const finalValue = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalValue);
        setIsRolling(false);

        // Ajout à l'historique
        setHistory((prev) => [THEMES[finalValue], ...prev.slice(0, 4)]);
      }
    }, 100);
  };

  const selectedTheme = diceValue ? THEMES[diceValue] : null;
  const ActiveIcon = selectedTheme ? selectedTheme.icon : Dices;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans antialiased flex flex-col justify-between">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-600/20 text-indigo-400 rounded-xl border border-indigo-500/30">
              <Sparkles className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Momento del Veritas
            </h1>
          </div>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-400">
            100% Frontend
          </span>
        </div>
      </header>

      {/* Main Content (Optimisé Desktop) */}
      <main className="max-w-6xl mx-auto px-6 py-12 w-full flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Section Lancer de Dé (Gauche sur Desktop) */}
          <div className="lg:col-span-5 flex flex-col items-center text-center space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-extrabold tracking-tight text-white">
                Lancez le dé
              </h2>
              <p className="text-slate-400 text-sm max-w-xs">
                Laissez le hasard choisir le thème de votre prochaine
                conversation.
              </p>
            </div>

            {/* Visualisation du Dé */}
            <div className="relative group">
              <div
                className={`w-48 h-48 rounded-3xl bg-slate-800 border-2 border-slate-700 shadow-2xl flex items-center justify-center transition-all duration-300 ${
                  isRolling
                    ? "animate-bounce shadow-indigo-500/20 border-indigo-500"
                    : "hover:border-slate-600"
                }`}
              >
                {diceValue ? (
                  <div
                    className={`flex flex-col items-center justify-center gap-2 transition-scale duration-300 ${
                      isRolling
                        ? "scale-90 opacity-50"
                        : "scale-100 opacity-100"
                    }`}
                  >
                    <span className="text-6xl font-black text-white">
                      {diceValue}
                    </span>
                    <ActiveIcon
                      className={`w-10 h-10 ${selectedTheme?.textColor}`}
                    />
                  </div>
                ) : (
                  <Dices className="w-20 h-20 text-slate-600 group-hover:text-slate-500 transition-colors" />
                )}
              </div>
            </div>

            {/* Bouton d'action */}
            <button
              onClick={rollDice}
              disabled={isRolling}
              className={`w-full max-w-xs py-4 px-8 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-3 transition-all duration-200 ${
                isRolling
                  ? "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                  : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 hover:shadow-indigo-500/50 hover:-translate-y-0.5 active:translate-y-0"
              }`}
            >
              <RotateCcw
                className={`w-5 h-5 ${isRolling ? "animate-spin" : ""}`}
              />
              {isRolling ? "Lancement..." : "Lancer le dé"}
            </button>
          </div>

          {/* Section Résultat / Carte (Droite sur Desktop) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {selectedTheme ? (
              <div
                className={`p-8 rounded-3xl bg-gradient-to-br ${selectedTheme.color} p-[2px] shadow-2xl transition-all duration-500`}
              >
                <div className="bg-slate-900/90 backdrop-blur-xl p-8 rounded-[22px] space-y-6">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-6">
                    <div className="flex items-center gap-4">
                      <div
                        className={`p-4 rounded-2xl ${selectedTheme.bgLight} ${selectedTheme.textColor}`}
                      >
                        <ActiveIcon className="w-8 h-8" />
                      </div>
                      <div>
                        <span className="text-xs uppercase tracking-widest text-slate-400 font-semibold">
                          Thème sélectionné
                        </span>
                        <h3 className="text-3xl font-bold text-white">
                          {selectedTheme.title}
                        </h3>
                      </div>
                    </div>
                    <span className="text-4xl font-black text-slate-700">
                      #{diceValue}
                    </span>
                  </div>

                  <p className="text-xl text-slate-200 font-medium leading-relaxed">
                    "{selectedTheme.description}"
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-3xl bg-slate-800/40 border border-slate-800/80 text-center py-16 flex flex-col items-center justify-center space-y-4">
                <div className="p-4 rounded-full bg-slate-800 text-slate-500">
                  <Dices className="w-8 h-8" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-semibold text-slate-300">
                    En attente du lancer...
                  </h3>
                  <p className="text-sm text-slate-500 max-w-sm">
                    Cliquez sur le bouton pour faire tourner le dé et découvrir
                    votre thème.
                  </p>
                </div>
              </div>
            )}

            {/* Historique rapide (Desktop) */}
            {history.length > 0 && (
              <div className="mt-8">
                <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                  Récemment tirés
                </h4>
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {history.map((item, idx) => {
                    const ItemIcon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/60 border border-slate-800 text-slate-300 text-xs shrink-0"
                      >
                        <ItemIcon className={`w-4 h-4 ${item.textColor}`} />
                        <span>{item.title}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Grille de référence des thèmes sur Desktop */}
        <div className="mt-20 pt-10 border-t border-slate-800">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-6 text-center">
            Aperçu des 6 Thèmes
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {Object.entries(THEMES).map(([num, theme]) => {
              const IconComponent = theme.icon;
              const isCurrent = parseInt(num) === diceValue;
              return (
                <div
                  key={num}
                  className={`p-4 rounded-xl border transition-all duration-200 ${
                    isCurrent
                      ? "bg-slate-800 border-indigo-500/50 shadow-md scale-105"
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-slate-500">
                      #{num}
                    </span>
                    <IconComponent className={`w-4 h-4 ${theme.textColor}`} />
                  </div>
                  <div className="font-semibold text-sm text-slate-200">
                    {theme.title}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        Momento del Veritas App
      </footer>
    </div>
  );
}
