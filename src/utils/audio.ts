
export const playSound = (type: 'boing' | 'slip' | 'splash' | 'wrong' | 'powerup' | 'ticking') => {
  const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  const now = ctx.currentTime;

  switch (type) {
    case 'boing':
      osc.type = 'sine';
      osc.frequency.setValueAtTime(200, now);
      osc.frequency.exponentialRampToValueAtTime(800, now + 0.1);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.3);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
      break;
    case 'slip':
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(100, now);
      osc.frequency.linearRampToValueAtTime(50, now + 0.5);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
      osc.start(now);
      osc.stop(now + 0.5);
      break;
    case 'splash':
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(50, now);
      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
      break;
    case 'wrong':
      osc.type = 'square';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.setValueAtTime(100, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
      break;
    case 'powerup':
      osc.type = 'sine';
      osc.frequency.setValueAtTime(400, now);
      osc.frequency.exponentialRampToValueAtTime(1200, now + 0.3);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
      break;
    case 'ticking':
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1000, now);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
      osc.start(now);
      osc.stop(now + 0.05);
      break;
  }
};

export const speak = (text: string, type?: 'correct' | 'wrong') => {
  if ('speechSynthesis' in window) {
    const utter = new SpeechSynthesisUtterance();
    
    const correctPhrases = [
      "Wah Nishu, mast jawab! Bete mauj kardi!",
      "Maa ka laadla pass ho gaya! Ghop Ghop Ghop!",
      "Meaooo! Billi khush ho gayi!",
      "Ghop Ghop Ghop! Superb Nishu!"
    ];
    
    const wrongPhrases = [
      "Pay Pay ke lag gaye! Meaooo!",
      "Ghop Ghop Ghop! Ye kya kar diya?",
      "Maa ka laadla bigad gaya! Saza bhugto!",
      "Ghop Ghop Ghop! Potty giraao!"
    ];

    if (type === 'correct') {
      utter.text = correctPhrases[Math.floor(Math.random() * correctPhrases.length)];
    } else if (type === 'wrong') {
      utter.text = wrongPhrases[Math.floor(Math.random() * wrongPhrases.length)];
    } else {
      utter.text = text;
    }

    utter.pitch = 1.6;
    utter.rate = 1.2;
    utter.volume = 1;
    utter.lang = 'hi-IN';

    const setVoice = () => {
      const voices = window.speechSynthesis.getVoices();
      const hindiVoice = voices.find(v => v.lang.includes('hi-IN')) || voices.find(v => v.lang.includes('hi'));
      if (hindiVoice) utter.voice = hindiVoice;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utter);
    };

    if (window.speechSynthesis.getVoices().length > 0) {
      setVoice();
    } else {
      window.speechSynthesis.onvoiceschanged = setVoice;
    }
  }
};
