// =====================================================================
// Wo zum Globus? – Töne
// Alle Geräusche werden im Browser erzeugt (Web Audio): keine Sound-Dateien,
// nichts zu laden, keine Lizenzfragen. Jeder Klang hat zwei Varianten (A/B);
// welche im Spiel läuft, steht in TON.WAHL.
// =====================================================================
const TON = (() => {
  let ctx = null, haupt = null, an = true;
  try { an = localStorage.getItem('globuspocus-ton') !== 'aus'; } catch (e) {}

  // Audio erst nach der ersten Berührung starten (Vorgabe von iPhone und Android)
  function kontext() {
    if (!ctx) {
      const A = window.AudioContext || window.webkitAudioContext;
      if (!A) return null;
      ctx = new A();
      haupt = ctx.createGain(); haupt.gain.value = 0.6; haupt.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  addEventListener('pointerdown', () => { if (an) kontext(); }, { passive: true, capture: true });

  // Ein einzelner Ton: Frequenz (optional gleitend), Wellenform, Dauer, Lautstärke, Startversatz
  function ton({ f = 440, f2 = 0, typ = 'sine', dauer = 0.15, laut = 0.2, start = 0, anschlag = 0.005, vibrato = 0 }) {
    const c = kontext(); if (!c) return;
    const t = c.currentTime + start, o = c.createOscillator(), g = c.createGain();
    o.type = typ;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dauer);
    if (vibrato) {   // leichtes Zittern im Ton (für die traurige Posaune)
      const lfo = c.createOscillator(), tiefe = c.createGain();
      lfo.frequency.value = 6; tiefe.gain.value = vibrato;
      lfo.connect(tiefe).connect(o.frequency); lfo.start(t); lfo.stop(t + dauer + 0.05);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(laut, t + anschlag);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
    let ziel = g;
    if (typ === 'sawtooth' || typ === 'square') {   // harte Wellenformen etwas weicher machen
      const tp = c.createBiquadFilter(); tp.type = 'lowpass'; tp.frequency.value = 1800;
      g.connect(tp); ziel = tp;
    }
    o.connect(g); ziel.connect(haupt);
    o.start(t); o.stop(t + dauer + 0.05);
  }
  // Rauschen durch einen wandernden Filter – klingt wie ein „Wusch“
  function rauschen({ dauer = 0.25, laut = 0.25, von = 400, bis = 2400, start = 0 }) {
    const c = kontext(); if (!c) return;
    const t = c.currentTime + start, n = Math.floor(c.sampleRate * dauer);
    const puffer = c.createBuffer(1, n, c.sampleRate), d = puffer.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    const q = c.createBufferSource(), bp = c.createBiquadFilter(), g = c.createGain();
    q.buffer = puffer; bp.type = 'bandpass'; bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(von, t); bp.frequency.exponentialRampToValueAtTime(bis, t + dauer);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(laut, t + dauer * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dauer);
    q.connect(bp).connect(g).connect(haupt); q.start(t); q.stop(t + dauer + 0.02);
  }
  const melodie = (noten, typ = 'triangle', laut = 0.2, schritt = 0.11, dauer = 0.18) =>
    noten.forEach((f, i) => f && ton({ f, typ, laut, start: i * schritt, dauer: i === noten.length - 1 ? dauer * 2.2 : dauer }));
  const glocke = (f, start = 0, laut = 0.18) => {   // Grundton + Obertöne, langes Ausklingen
    ton({ f, laut, start, dauer: 0.9 }); ton({ f: f * 2.01, laut: laut * 0.4, start, dauer: 0.6 }); ton({ f: f * 3.02, laut: laut * 0.2, start, dauer: 0.4 });
  };

  // Alle Klänge mit zwei Varianten. Namen erscheinen auch auf der Probe-Seite toene.html
  const KLAENGE = {
    pin:        { titel: 'Pin setzen',            A: ['Plopp',     () => ton({ f: 700, f2: 280, dauer: 0.12, laut: 0.35 })],
                                                  B: ['Klack',     () => { ton({ f: 900, typ: 'triangle', dauer: 0.04, laut: 0.25 }); ton({ f: 1350, typ: 'triangle', dauer: 0.06, laut: 0.18, start: 0.035 }); }] },
    abgeben:    { titel: 'Tipp abgeben',          A: ['Wusch',     () => rauschen({ dauer: 0.28, laut: 0.3 })],
                                                  B: ['Bestätigt', () => { ton({ f: 660, dauer: 0.09, laut: 0.22 }); ton({ f: 990, dauer: 0.14, laut: 0.22, start: 0.08 }); }] },
    tick:       { titel: 'Countdown (letzte 10 s)', A: ['Holzklopfen', () => ton({ f: 900, f2: 700, typ: 'triangle', dauer: 0.05, laut: 0.16 })],
                                                  B: ['Piep',      () => ton({ f: 1000, dauer: 0.06, laut: 0.1 })] },
    tickLetzte: { titel: 'Countdown (3, 2, 1)',   A: ['Holzklopfen hoch', () => ton({ f: 1300, f2: 1000, typ: 'triangle', dauer: 0.07, laut: 0.26 })],
                                                  B: ['Piep hoch', () => ton({ f: 1500, dauer: 0.09, laut: 0.16 })] },
    super:      { titel: 'Treffer ab 900 Punkten', A: ['Fanfare',  () => melodie([523, 659, 784, 1047], 'triangle', 0.22)],
                                                  B: ['Glocken',   () => { glocke(784); glocke(988, 0.12); glocke(1175, 0.24); }] },
    gut:        { titel: '500 bis 899 Punkte',    A: ['Aufwärts',  () => melodie([392, 523], 'triangle', 0.2, 0.12)],
                                                  B: ['Ding',      () => glocke(880)] },
    mies:       { titel: '1 bis 499 Punkte',      A: ['Abwärts',   () => melodie([330, 262], 'triangle', 0.2, 0.14)],
                                                  B: ['Boing',     () => ton({ f: 320, f2: 120, dauer: 0.4, laut: 0.25, vibrato: 12 })] },
    daneben:    { titel: '0 Punkte / kein Tipp',  A: ['Traurige Posaune', () => { [392, 370, 349].forEach((f, i) => ton({ f, typ: 'sawtooth', dauer: 0.3, laut: 0.16, start: i * 0.32 })); ton({ f: 330, typ: 'sawtooth', dauer: 0.9, laut: 0.16, start: 0.96, vibrato: 7 }); }],
                                                  B: ['Buzzer',    () => ton({ f: 140, typ: 'square', dauer: 0.45, laut: 0.18 })] },
    ende:       { titel: 'Spielende',             A: ['Jingle',    () => melodie([523, 659, 784, 659, 1047], 'triangle', 0.2, 0.13)],
                                                  B: ['Tusch',     () => { [523, 659, 784, 1047].forEach(f => ton({ f, typ: 'triangle', dauer: 0.9, laut: 0.12 })); }] },
    emoji:      { titel: 'Emoji kommt an',        A: ['Blubb',     () => ton({ f: 400, f2: 900, dauer: 0.1, laut: 0.25 })],
                                                  B: ['Pop',       () => rauschen({ dauer: 0.06, laut: 0.35, von: 1500, bis: 3000 })] },
    klick:      { titel: 'Knopf antippen',        A: ['Leiser Klick', () => ton({ f: 1800, typ: 'triangle', dauer: 0.025, laut: 0.06 })],
                                                  B: ['Kein Ton',  () => {}] }
  };
  // Die im Spiel verwendete Variante je Klang – Bennys Auswahl vom 09.12.2026 ('aus' = kein Ton)
  const WAHL = { pin: 'B', abgeben: 'B', tick: 'A', tickLetzte: 'aus', super: 'A', gut: 'aus', mies: 'aus', daneben: 'A', ende: 'A', emoji: 'aus', klick: 'aus' };

  return {
    KLAENGE, WAHL,
    spiele(name, variante) {
      if (!an || !KLAENGE[name]) return;
      if (!variante && WAHL[name] === 'aus') return;
      try { KLAENGE[name][variante || WAHL[name] || 'A'][1](); } catch (e) {}
    },
    // Zum Anhören auf der Probe-Seite – spielt auch, wenn der Ton im Spiel aus ist
    probe(name, variante) { if (!kontext()) return; try { KLAENGE[name][variante][1](); } catch (e) {} },
    // Ergebnis-Klang passend zu den Punkten einer Runde
    ergebnis(p) { this.spiele(p >= 900 ? 'super' : p >= 500 ? 'gut' : p > 0 ? 'mies' : 'daneben'); },
    an: () => an,
    setzeAn(v) { an = !!v; try { localStorage.setItem('globuspocus-ton', an ? 'an' : 'aus'); } catch (e) {} if (an) kontext(); }
  };
})();
