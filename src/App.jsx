// Plan jest taki:
// komponent Bohater i komponent Potwór
// - wyświetlają portret (obrazek/emoji)
// - wyświetlają statystyki (HP, Atak)
//
// Gracz ma 5 punktów do rozdania
// - może je dać w HP (+10 za punkt)
// - albo w Atak (+1 za punkt)
//
// Potem walka:
// - w turze gracze zadają losowe obrażenia (np. 7-13 + modyfikator z ataku)
// - odejmowanie od HP przeciwnika
// - sprawdzanie, czy ktoś ma <= 0 HP
//
// - po wygraniu kolejne 5pkt i mociejszy przeciwnik
//
// UI:
// - statystyki gracza i potwora w "okienkach"
// - log walki (np. tablica stringów -> render lista <li>)
// - guzik Reset:
// - resetuje walkę (HP, log)
// - opcjonalnie resetuje punkty traitów

import { useState, useEffect, useRef } from "react";

const InitialHero = { maxHp: 100, hp: 100, attack: 10, points: 5 };
const InitialMonster = { maxHp: 100, hp: 100, attack: 10, lvl: 1 };

function App() {
  const [hero, setHero] = useState({ ...InitialHero });
  const [monster, setMonster] = useState({ ...InitialMonster });
  const [isFighting, setIsFighting] = useState(false);
  const [logs, setLogs] = useState([]);

  const [heroAvatar] = useState(
    () => `https://robohash.org/${crypto.randomUUID()}?set=set2`
  );
  const [monsterAvatar] = useState(
    () => `https://robohash.org/${crypto.randomUUID()}?set=set1`
  );

  const heroRef = useRef(hero);
  const monsterRef = useRef(monster);
  const fightingRef = useRef(isFighting);

  useEffect(() => {
    heroRef.current = hero;
  }, [hero]);
  useEffect(() => {
    monsterRef.current = monster;
  }, [monster]);
  useEffect(() => {
    fightingRef.current = isFighting;
  }, [isFighting]);

  function getRandomDamage(baseAttack) {
    const variation = Math.floor(Math.random() * 7) - 3;
    return Math.max(0, baseAttack + variation);
  }

  useEffect(() => {
    if (!isFighting) return;
    const id = setInterval(() => {
      const h = heroRef.current;
      const m = monsterRef.current;
      if (!fightingRef.current) return;
      if (h.hp <= 0 || m.hp <= 0) {
        clearInterval(id);
        setIsFighting(false);
        return;
      }

      const newLogs = [];
      const heroDmg = getRandomDamage(h.attack);
      const mHpAfter = Math.max(0, m.hp - heroDmg);
      newLogs.push({
        message: `🤺 Bohater uderza za ${heroDmg} dmg`,
        side: "hero",
      });

      if (mHpAfter === 0) {
        newLogs.push({ message: "🎉 Bohater wygrał!", side: "hero" });
        setMonster((prev) => ({ ...prev, hp: 0 }));
        increseMonsterLvl();
        setHero((prev) => ({
          ...prev,
          points: prev.points + 5,
          hp: prev.maxHp,
        }));
        setLogs((prev) => [...prev, ...newLogs]);
        clearInterval(id);
        setIsFighting(false);
        return;
      }

      const monsterDmg = getRandomDamage(m.attack);
      const hHpAfter = Math.max(0, h.hp - monsterDmg);
      newLogs.push({
        message: `🤖 Potwór uderza za ${monsterDmg} dmg`,
        side: "monster",
      });

      setMonster((prev) => ({ ...prev, hp: mHpAfter }));
      setHero((prev) => ({ ...prev, hp: hHpAfter }));
      setLogs((prev) => [...prev, ...newLogs]);

      if (hHpAfter === 0) {
        setLogs((prev) => [
          ...prev,
          { message: "💀 Potwór wygrał", side: "monster" },
        ]);
        clearInterval(id);
        setIsFighting(false);
      }
    }, 2000);
    return () => clearInterval(id);
  }, [isFighting]);

  function increseAttack() {
    if (hero.points <= 0) return;
    setHero((prev) => ({
      ...prev,
      attack: prev.attack + 1,
      points: prev.points - 1,
    }));
  }
  function increseHP() {
    if (hero.points <= 0) return;
    setHero((prev) => ({
      ...prev,
      maxHp: prev.maxHp + 10,
      hp: Math.min(prev.hp + 10, prev.maxHp + 10),
      points: prev.points - 1,
    }));
  }
  function increseMonsterLvl() {
    setMonster((prev) => ({
      ...prev,
      lvl: prev.lvl + 1,
      maxHp: prev.maxHp + 20,
      hp: prev.maxHp + 20,
      attack: prev.attack + 5,
    }));
  }
  function resetGame() {
    setHero({ ...InitialHero });
    setMonster({ ...InitialMonster });
    setLogs([]);
    setIsFighting(false);
  }
  function startFight() {
    if (isFighting) return;
    setIsFighting(true);
  }

  return (
    <div className="flex flex-col items-center justify-center bg-slate-800 text-white h-screen w-screen pb-4 pt-0 px-6 ">
      <main className="flex flex-wrap  h-full w-full justify-between items-center gap-6">
        <Hero
          hero={hero}
          heroAvatar={heroAvatar}
          onIncreseAttack={increseAttack}
          onIncreseHP={increseHP}
        />
        <Buttons
          onResetGame={resetGame}
          isFighting={isFighting}
          startFight={startFight}
        />
        <Monster monster={monster} monsterAvatar={monsterAvatar} />
      </main>
      <Logs logs={logs} />
    </div>
  );
}
export default App;

function Hero({ hero, heroAvatar, onIncreseAttack, onIncreseHP }) {
  return (
    <div className="w-90 h-120 rounded-3xl border-gray-400 bg-slate-700 shadow-xl flex flex-col p-4 pt-2 items-center gap-4">
      <img
        src={heroAvatar}
        alt="Hero"
        className="-scale-x-100 w-1/2  animate-bounce-on-hit"
      />
      <div className="w-full flex flex-col items-center text-xl gap-2">
        <h2 className="text-3xl font-bold">🤺 Bohater</h2>
        <div className="w-full flex justify-between items-center px-2">
          <p className="text-yellow-400">⚔️ {hero.attack}</p>
          <button
            onClick={onIncreseAttack}
            className="w-6 h-6 bg-blue-600 hover:bg-blue-700 rounded-md"
          >
            +
          </button>
        </div>
        <div className="w-full flex justify-between items-center px-2">
          <p className="text-red-400">❤️ {hero.maxHp}</p>
          <button
            onClick={onIncreseHP}
            className="w-6 h-6 bg-blue-600 hover:bg-blue-700 rounded-md"
          >
            +
          </button>
        </div>
      </div>
      <div className="w-full bg-red-800 rounded-full relative">
        <div
          className="bg-green-500 h-5 rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${Math.max(
              0,
              Math.min(100, (hero.hp / hero.maxHp) * 100)
            )}%`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-white text-sm font-bold">
          {hero.hp}/{hero.maxHp}
        </div>
      </div>
      {hero.points > 0 && (
        <p className="mt-2 text-yellow-300 animate-pulse">
          Punkty do rozdania: {hero.points}
        </p>
      )}
    </div>
  );
}

function Buttons({ onResetGame, isFighting, startFight }) {
  return (
    <div className="flex flex-col gap-4 ">
      <button
        onClick={() => (isFighting ? null : startFight())}
        className="w-48  h-12 bg-blue-600 rounded-2xl hover:bg-blue-700 font-bold text-xl"
      >
        {isFighting ? "⏹ STOP" : "▶ START"}
      </button>
      <button
        onClick={onResetGame}
        className="w-48  h-12 bg-red-600 rounded-2xl hover:bg-red-700 font-bold text-xl"
      >
        ⟲ RESET
      </button>
    </div>
  );
}

function Monster({ monster, monsterAvatar }) {
  return (
    <div className="w-90 h-120  rounded-3xl border-gray-400 bg-slate-700 shadow-xl flex flex-col p-4 pt-2 items-center gap-4">
      <img
        src={monsterAvatar}
        alt="Monster"
        className="w-1/2  animate-bounce-on-hit"
      />
      <div className="w-full flex flex-col items-center text-xl gap-2">
        <h2 className="text-3xl font-bold">🤖 Oponent lvl {monster.lvl}</h2>
        <p className="text-yellow-400">⚔️ {monster.attack}</p>
        <p className="text-red-400">❤️ {monster.hp}</p>
      </div>
      <div className="w-full bg-red-800 rounded-full relative">
        <div
          className="bg-green-500 h-5 rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${Math.max(
              0,
              Math.min(100, (monster.hp / monster.maxHp) * 100)
            )}%`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center text-white text-sm font-bold">
          {monster.hp}/{monster.maxHp}
        </div>
      </div>
    </div>
  );
}

function Logs({ logs }) {
  const endRef = useRef(null);
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  return (
    <div className="w-full max-h-60  rounded-3xl border-gray-400 bg-slate-700 border-2 flex flex-col p-3 gap-2 overflow-y-scroll">
      {logs.map((log, i) => (
        <p
          key={i}
          className={`px-3 py-1 rounded-2xl max-w-[80%] ${
            log.side === "hero"
              ? "self-start bg-blue-500 text-white"
              : "self-end bg-red-500 text-white"
          }`}
        >
          {log.message}
        </p>
      ))}
      <div ref={endRef} />
    </div>
  );
}
