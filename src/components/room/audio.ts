/**
 * Música lo-fi y "murmullo" del robot generados con Web Audio.
 * Sin ficheros de audio: cero descargas y sin problemas de derechos.
 *
 * La música es generativa: una progresión de acordes fija (piano eléctrico,
 * bajo y batería suave) con una melodía pentatónica aleatoria por encima,
 * así nunca suena exactamente igual.
 */

const BPM = 72;
const STEP = 60 / BPM / 2; // corcheas
const SWING = 0.12;
const MUSIC_VOLUME = 0.42;
const DUCKED_VOLUME = 0.22;

// Fmaj7 · Em7 · Dm7 · Cmaj7 (un compás cada uno)
const CHORDS = [
  [53, 57, 60, 64],
  [52, 55, 59, 62],
  [50, 53, 57, 60],
  [48, 52, 55, 59],
];
const MELODY = [69, 72, 74, 76, 79, 81, 84]; // La menor / Do mayor pentatónica
const VOICE_RATIOS = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3];

const midiToHz = (m: number) => 440 * 2 ** ((m - 69) / 12);

class RoomAudio {
  private ctx: AudioContext | null = null;
  private music!: GainNode;
  private sfx!: GainNode;
  private noise!: AudioBuffer;
  private vinyl: AudioBufferSourceNode | null = null;
  private timer = 0;
  private step = 0;
  private nextTime = 0;
  private enabled = false;
  private lastBlip = 0;

  private setup() {
    if (this.ctx) return this.ctx;
    const ctx = new AudioContext();
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    comp.connect(ctx.destination);

    const tone = ctx.createBiquadFilter();
    tone.type = 'lowpass';
    tone.frequency.value = 4200;
    tone.connect(comp);

    this.music = ctx.createGain();
    this.music.gain.value = 0;
    this.music.connect(tone);

    this.sfx = ctx.createGain();
    this.sfx.gain.value = 0.5;
    this.sfx.connect(comp);

    this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = this.noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) void ctx.suspend();
      else if (this.enabled) void ctx.resume();
    });
    this.ctx = ctx;
    return ctx;
  }

  setEnabled(on: boolean) {
    if (on === this.enabled) return;
    this.enabled = on;
    if (on) {
      const ctx = this.setup();
      // Los navegadores solo dejan sonar audio tras un gesto del usuario
      if (ctx.state !== 'running') {
        void ctx.resume();
        const unlock = () => void ctx.resume();
        window.addEventListener('pointerdown', unlock, { once: true });
        window.addEventListener('keydown', unlock, { once: true });
      }
      this.startVinyl();
      this.music.gain.cancelScheduledValues(ctx.currentTime);
      this.music.gain.setTargetAtTime(MUSIC_VOLUME, ctx.currentTime, 0.8);
      this.step = 0;
      this.nextTime = ctx.currentTime + 0.1;
      window.clearInterval(this.timer);
      this.timer = window.setInterval(() => this.schedule(), 25);
    } else if (this.ctx) {
      const ctx = this.ctx;
      this.music.gain.cancelScheduledValues(ctx.currentTime);
      this.music.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
      window.setTimeout(() => {
        if (this.enabled) return;
        window.clearInterval(this.timer);
        this.vinyl?.stop();
        this.vinyl = null;
        void ctx.suspend();
      }, 900);
    }
  }

  /** Baja la música mientras habla el robot para que se entienda el murmullo. */
  setTalking(talking: boolean) {
    if (!this.ctx || !this.enabled) return;
    this.music.gain.setTargetAtTime(talking ? DUCKED_VOLUME : MUSIC_VOLUME, this.ctx.currentTime, 0.3);
  }

  /** Un "bip" corto por sílaba. El tono depende de la letra: suena a voz, no a ruido. */
  blip(char: string) {
    const ctx = this.ctx;
    if (!ctx || !this.enabled || ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (now - this.lastBlip < 0.055) return;
    this.lastBlip = now;

    const code = char.toLowerCase().charCodeAt(0);
    const freq = 420 * VOICE_RATIOS[code % VOICE_RATIOS.length] * (0.97 + Math.random() * 0.06);
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.82, now + 0.07);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 1500;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.09, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    osc.connect(filter).connect(gain).connect(this.sfx);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  private schedule() {
    const ctx = this.ctx;
    if (!ctx || ctx.state !== 'running') return;
    while (this.nextTime < ctx.currentTime + 0.12) {
      const swing = this.step % 2 === 1 ? STEP * SWING : 0;
      this.playStep(this.step, this.nextTime + swing);
      this.step++;
      this.nextTime += STEP;
    }
  }

  private playStep(step: number, t: number) {
    const inBar = step % 8;
    const chord = CHORDS[Math.floor(step / 8) % CHORDS.length];

    if (inBar === 0) chord.forEach((n, i) => this.keys(t + i * 0.025, n, 0.07));
    if (inBar === 5) chord.slice(1).forEach((n, i) => this.keys(t + i * 0.02, n + 12, 0.035));
    if (inBar === 0 || inBar === 3) this.bass(t, chord[0] - 12);
    if (inBar === 0 || inBar === 5) this.kick(t);
    if (inBar === 2 || inBar === 6) this.snare(t);
    this.hat(t, inBar % 2 === 0 ? 0.03 : 0.018);

    if (inBar !== 0 && Math.random() < 0.2) {
      const note = MELODY[Math.floor(Math.random() * MELODY.length)];
      this.keys(t, note, 0.035, 1.6);
    }
  }

  /** Piano eléctrico: FM sencilla con un ataque metálico que se apaga rápido. */
  private keys(t: number, midi: number, vel: number, length = 2.6) {
    const ctx = this.ctx!;
    const f = midiToHz(midi);
    const carrier = ctx.createOscillator();
    carrier.frequency.value = f;
    const mod = ctx.createOscillator();
    mod.frequency.value = f;
    const modGain = ctx.createGain();
    modGain.gain.setValueAtTime(f * 1.4, t);
    modGain.gain.exponentialRampToValueAtTime(f * 0.05, t + 0.4);
    mod.connect(modGain).connect(carrier.frequency);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vel, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    carrier.connect(gain).connect(this.music);
    carrier.start(t);
    mod.start(t);
    carrier.stop(t + length);
    mod.stop(t + length);
  }

  private bass(t: number, midi: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.value = midiToHz(midi);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.16, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + STEP * 2.6);
    osc.connect(gain).connect(this.music);
    osc.start(t);
    osc.stop(t + STEP * 3);
  }

  private kick(t: number) {
    const ctx = this.ctx!;
    const osc = ctx.createOscillator();
    osc.frequency.setValueAtTime(110, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.32, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
    osc.connect(gain).connect(this.music);
    osc.start(t);
    osc.stop(t + 0.4);
  }

  private noiseHit(t: number, type: BiquadFilterType, freq: number, vel: number, length: number) {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = this.noise;
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vel, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    src.connect(filter).connect(gain).connect(this.music);
    src.start(t, Math.random() * 0.5);
    src.stop(t + length + 0.02);
  }

  private snare(t: number) {
    this.noiseHit(t, 'bandpass', 1800, 0.12, 0.14);
  }

  private hat(t: number, vel: number) {
    this.noiseHit(t, 'highpass', 7000, vel, 0.04);
  }

  /** Crepitar de vinilo de fondo. */
  private startVinyl() {
    const ctx = this.ctx!;
    if (this.vinyl) return;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.04 + (Math.random() < 0.0004 ? (Math.random() - 0.5) * 1.6 : 0);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 2500;
    filter.Q.value = 0.5;
    const gain = ctx.createGain();
    gain.gain.value = 0.25;
    src.connect(filter).connect(gain).connect(this.music);
    src.start();
    this.vinyl = src;
  }
}

export const roomAudio = new RoomAudio();
