import React from "react";

export default function WeddingInvite() {
  const cards = [
    {
      title: "Our Story",
      desc: "A magical cinematic journey of love.",
    },
    {
      title: "Wedding Events",
      desc: "Celebrate every beautiful moment with us.",
    },
    {
      title: "Gallery",
      desc: "Memories captured forever in time.",
    },
    {
      title: "RSVP",
      desc: "Confirm your graceful presence.",
    },
  ];

  const stories = [
    {
      title: "Destiny Meet",
      desc: "A rainy evening where two hearts met for the first time.",
    },
    {
      title: "Friendship Bloom",
      desc: "Conversations turned into unforgettable memories.",
    },
    {
      title: "Endless Love",
      desc: "A love story filled with dreams, smiles and forever promises.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden relative font-sans">
      <div className="absolute top-10 left-10 w-96 h-96 bg-yellow-500/20 blur-3xl rounded-full animate-pulse" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-red-500/20 blur-3xl rounded-full animate-pulse" />

      <section className="relative z-10 h-screen flex flex-col items-center justify-center text-center px-6">
        <p className="uppercase tracking-[8px] text-yellow-300 text-sm mb-5">
          A Cinematic Wedding Experience
        </p>

        <h1 className="text-5xl md:text-8xl font-bold text-yellow-300 drop-shadow-2xl animate-pulse">
          Suriya ❤️ Jyothika
        </h1>

        <p className="mt-6 text-gray-300 max-w-2xl text-lg">
          Welcome to our magical journey of love, memories and forever.
        </p>

        <a
          href="#story"
          className="mt-10 px-8 py-4 rounded-full bg-gradient-to-r from-yellow-500 to-yellow-700 text-black font-semibold hover:scale-105 transition-all duration-300 shadow-2xl shadow-yellow-500/40"
        >
          Enter Our Story
        </a>
      </section>

      <section className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-8 py-16 max-w-7xl mx-auto">
        {cards.map((card) => (
          <div
            key={card.title}
            className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 hover:scale-105 hover:bg-white/20 transition-all duration-300 shadow-2xl"
          >
            <h2 className="text-2xl text-yellow-300 font-semibold mb-4">
              {card.title}
            </h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              {card.desc}
            </p>
          </div>
        ))}
      </section>

      <section id="story" className="relative z-10 py-24 px-6">
        <h2 className="text-5xl font-bold text-center text-yellow-300 mb-16">
          Our Journey
        </h2>

        <div className="space-y-10 max-w-5xl mx-auto">
          {stories.map((story) => (
            <div
              key={story.title}
              className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-3xl p-8 hover:bg-white/20 transition-all duration-300"
            >
              <h3 className="text-3xl text-yellow-200 font-bold mb-4">
                {story.title}
              </h3>
              <p className="text-gray-300 text-lg">{story.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 py-24 px-6">
        <div className="backdrop-blur-xl bg-white/10 border border-white/10 rounded-[40px] max-w-3xl mx-auto p-10 shadow-2xl">
          <h2 className="text-5xl text-center text-yellow-300 font-bold mb-10">
            RSVP
          </h2>

          <div className="space-y-6">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-2xl bg-black/40 border border-white/10 text-white outline-none"
            />

            <input
              type="text"
              placeholder="Phone Number"
              className="w-full p-4 rounded-2xl bg-black/40 border border-white/10 text-white outline-none"
            />

            <input
              type="number"
              placeholder="Guests Count"
              className="w-full p-4 rounded-2xl bg-black/40 border border-white/10 text-white outline-none"
            />

            <button className="w-full py-4 rounded-2xl bg-gradient-to-r from-yellow-500 to-yellow-700 text-black font-bold hover:scale-105 transition-all duration-300 shadow-xl shadow-yellow-500/30">
              Confirm Presence
            </button>
          </div>
        </div>
      </section>

      <footer className="relative z-10 text-center py-10 text-gray-400 border-t border-white/10">
        Made with ❤️ by Velora
      </footer>
    </div>
  );
}
