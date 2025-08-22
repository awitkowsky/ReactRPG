// Plan jest taki:
// komponent Bohater i komponent Potwór
//   - wyświetlają portret (obrazek/emoji)
//   - wyświetlają statystyki (HP, Atak)

import { useState } from "react";

// Gracz ma 5 punktów do rozdania
//   - może je dać w HP (+10 za punkt)
//   - albo w Atak (+1 za punkt)

// Potem walka:
//   - w turze gracze zadają losowe obrażenia (np. 7-13 + modyfikator z ataku)
//   - odejmowanie od HP przeciwnika
//   - sprawdzanie, czy ktoś ma <= 0 HP

//   - po wygraniu kolejne 5pkt i mociejszy przeciwnik

// UI:
//   - statystyki gracza i potwora w "okienkach"
//   - log walki (np. tablica stringów -> render lista <li>)
//   - guzik Reset:
//       - resetuje walkę (HP, log)
//       - opcjonalnie resetuje punkty traitów

function App() {
  const [hero, setHero] = useState({
    maxHp: 100,
    hp: 100,
    attack: 10,
    points: 5,
  });

  const [monster, setMonster] = useState({
    maxHp: 100,
    hp: 10,
    attack: 10,
  });

  function increseAttack() {
    setHero((prev) => ({
      ...prev,
      attack: prev.attack + 1,
      points: prev.points - 1,
    }));
  }

  function increseHP() {
    setHero((prev) => ({
      ...prev,
      hp: prev.hp + 10,
      maxHp: prev.maxHp + 10,
      points: prev.points - 1,
    }));
  }

  return (
    <div className="flex flex-col items-center justify-center bg-gray-600 text-white h-screen w-screen pb-4 pt-0 px-20">
      <main className="flex flex-row h-full w-full justify-between items-center ">
        <Hero
          hero={hero}
          onIncreseAttack={increseAttack}
          onIncreseHP={increseHP}
        />
        <Buttons />
        <Monster monster={monster} />
      </main>

      <Logs />
    </div>
  );
}
export default App;

function Hero({ hero, onIncreseAttack, onIncreseHP }) {
  return (
    <div className="w-120 h-150 rounded-3xl border-gray-400 bg-gray-500 border-3 flex flex-col p-6 pt-0 items-center gap-4">
      <img
        src={`https://robohash.org/${Math.random()
          .toString(16)
          .slice(2)}?set=set2`}
        alt="Monster"
        className="-scale-x-100 w-3/5"
      />
      <div className="w-full border-t-2 border-gray-400 pt-2 flex flex-col items-center h-full text-xl">
        <h2 className="text-4xl tracking-wider font-bold m-2 mb-6">
          Bohater 🤺
        </h2>
        <div className="w-full flex flex-row justify-between items-center px-2 ">
          <p>Atak: {hero.attack}</p>
          <button
            onClick={onIncreseAttack}
            className="w-6 h-6 bg-blue-600 hover:bg-blue-700 hover:border-1 border-white rounded-md flex items-center justify-center"
          >
            +
          </button>
        </div>
        <div className="w-full flex flex-row justify-between items-center px-2">
          <p>Punkty życia: {hero.hp}</p>
          <button
            onClick={onIncreseHP}
            className="w-6 h-6 bg-blue-600 hover:bg-blue-700 hover:border-1 border-white rounded-md flex items-center justify-center"
          >
            +
          </button>
        </div>
      </div>

      <div className="w-full bg-red-700 rounded-full h-4 relative">
        <div
          className="bg-green-500 h-4 rounded-full"
          style={{ width: `${(hero.hp / hero.maxHp) * 100}%` }}
        ></div>
        <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
          {hero.hp}/{hero.maxHp}
        </div>
      </div>

      <p className="mt-2 w-full border-t-2 border-gray-400 text-center pt-2">
        Ilość dostępnych punktów: {hero.points}
      </p>
    </div>
  );
}

function Buttons() {
  return (
    <div className="flex flex-col gap-6">
      <button className="w-80 h-15 bg-blue-600 rounded-2xl hover:bg-blue-700 hover:border-1 border-white font-bold text-xl text-white tracking-widest">
        START {/* który może będzie zamieniać się na stop w trakcie walki */}
      </button>

      <button className="w-80 h-15 bg-red-600 rounded-2xl hover:bg-red-700 hover:border-1 border-white font-bold text-xl text-white tracking-widest">
        RESET
      </button>
    </div>
  );
}

function Monster({ monster }) {
  return (
    <div className="w-120 h-150 rounded-3xl border-3 border-gray-400 bg-gray-500 flex flex-col p-6 pt-0 items-center gap-4">
      <img
        src={`https://robohash.org/${Math.random()
          .toString(16)
          .slice(2)}?set=set1`}
        alt="Monster"
        className="w-3/5"
      />

      <div className="w-full border-t-2 border-gray-400 pt-2 flex flex-col items-center h-full text-xl">
        <h2 className="text-4xl tracking-wider font-bold m-2 mb-6">
          Oponent 🤖
        </h2>
        <p className="w-full text-left px-2">Atak: {monster.attack}</p>
        <p className="w-full text-left px-2">Punkty życia: {monster.maxHp}</p>
      </div>

      <div className="w-full bg-red-700 rounded-full h-4 relative">
        <div
          className="bg-green-500 h-4 rounded-full"
          style={{ width: `${(monster.hp / monster.maxHp) * 100}%` }}
        ></div>
        <div className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold">
          {monster.hp}/{monster.maxHp}
        </div>
      </div>
    </div>
  );
}

function Logs() {
  return (
    <div className="w-full h-50 rounded-3xl border-gray-400 bg-gray-500 border-3 flex flex-col p-2 gap-1 overflow-y-scroll">
      <p className="self-start bg-gray-400 px-3 py-1 rounded-2xl max-w-[80%]">
        Gracz: <b>Twój stary</b> zaatakował za 69 obrażeń.
      </p>
      <p className="self-end bg-gray-600 px-3 py-1 rounded-2xl max-w-[80%] text-right">
        Gracz: <b>Twój stary</b> zaatakował za 69 obrażeń.
      </p>
      <p className="self-start bg-gray-400 px-3 py-1 rounded-2xl max-w-[80%]">
        Gracz: <b>Twój stary</b> zaatakował za 69 obrażeń.
      </p>
      <p className="self-end bg-gray-600 px-3 py-1 rounded-2xl max-w-[80%] text-right">
        Gracz: <b>Twój stary</b> zaatakował za 69 obrażeń.
      </p>
      <p className="self-start bg-gray-400 px-3 py-1 rounded-2xl max-w-[80%]">
        Gracz: <b>Twój stary</b> zaatakował za 69 obrażeń.
      </p>
      <p className="self-end bg-gray-600 px-3 py-1 rounded-2xl max-w-[80%] text-right">
        Gracz: <b>Twój stary</b> zaatakował za 69 obrażeń.
      </p>
      <p className="self-start bg-gray-400 px-3 py-1 rounded-2xl max-w-[80%]">
        Gracz: <b>Twój stary</b> zaatakował za 69 obrażeń.
      </p>
      <p className="self-end bg-gray-600 px-3 py-1 rounded-2xl max-w-[80%] text-right">
        Gracz: <b>Twój stary</b> zaatakował za 69 obrażeń.
      </p>
      <p className="self-start bg-gray-400 px-3 py-1 rounded-2xl max-w-[80%]">
        Gracz: <b>Twój stary</b> zaatakował za 69 obrażeń.
      </p>
    </div>
  );
}

// 1. reset
// 2. walka
// 3. logi
