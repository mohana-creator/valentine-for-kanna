"use client";
import { useState } from "react";
import confetti from "canvas-confetti";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [noPosition, setNoPosition] = useState({ top: "60%", left: "55%" });

  const yesButtonSize = Math.min(noCount * 6 + 18, 42);

  const handleNoClick = () => {
    setNoCount(noCount + 1);
    setNoPosition({
      top: `${Math.random() * 70 + 10}%`,
      left: `${Math.random() * 70 + 10}%`,
    });
  };

  const handleYesClick = () => {
    setYesPressed(true);
    confetti({
      particleCount: 150,
      spread: 90,
      origin: { y: 0.6 },
    });
  };

  const getNoButtonText = () => {
    const phrases = [
      "No",
      "Are you sure?",
      "Really sure?",
      "Think again!",
      "Last chance!",
      "Surely not?",
      "Have a heart 🥺",
      "Kanna 😢",
      "Pleaseee 💔",
      "You're breaking my heart 💔",
    ];
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4 text-center bg-pink-50 overflow-hidden">
      {yesPressed ? (
        <>
          <img className="w-48 mb-4" src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" />
          <h1 className="text-3xl font-bold text-pink-600">Ok yay!!! 💖</h1>
          <p>I knew you’d say yes, Kanna 🥰</p>
        </>
      ) : (
        <>
          <img className="w-48 mb-4" src="https://gifdb.com/images/high/cute-love-bear-roses-ou7zho5oosxnpo6k.gif" />
          <h1 className="text-2xl font-bold mb-10">Kanna, will you be my Valentine? 💘</h1>

          <button
            onClick={handleYesClick}
            style={{ fontSize: `${yesButtonSize}px` }}
            className="bg-green-500 text-white font-bold py-3 px-8 rounded-full mb-6"
          >
            Yes 💕
          </button>

          <button
            onClick={handleNoClick}
            className="absolute bg-red-500 text-white font-bold py-3 px-6 rounded-full"
            style={{ top: noPosition.top, left: noPosition.left, transform: "translate(-50%, -50%)" }}
          >
            {getNoButtonText()}
          </button>
        </>
      )}
    </div>
  );
}
