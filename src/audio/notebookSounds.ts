/**
 * Procedural Web Audio Foley Engine for the Vintage Cloth Notebook
 * -------------------------------------------------------------------
 * Synthesizes organic, non-repetitive acoustic cues without relying on
 * external audio files:
 *  - playCoverTouch(): subtle woven linen bookcloth tap & dry brush
 *  - playPageTouch(): delicate dry cotton-paper finger brush
 *  - playPageFlip(): realistic vintage paper turn rustle & air sweep
 *  - playBookClose(): weighty muffled hardcover thud + soft air puff
 *  - playTabFlutter(): crisp rapid multi-page flutter when jumping tabs
 */

class NotebookSoundEngine {
  private ctx: AudioContext | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private enabled = true;
  private lastTouchAt = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(value: boolean): void {
    this.enabled = value;
  }

  public toggle(): boolean {
    this.enabled = !this.enabled;
    if (this.enabled) {
      this.playPageTouch();
    }
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {
        // Browser will allow audio on next user gesture
      });
    }

    if (!this.noiseBuffer && this.ctx) {
      const length = Math.floor(this.ctx.sampleRate * 1.2);
      const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      // Warm pink-tinted noise for organic paper and cloth fibers
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < length; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.14) * 1.65;
      }
      this.noiseBuffer = buffer;
    }

    return this.ctx;
  }

  private randomOffset(range: number): number {
    return (Math.random() * 2 - 1) * range;
  }

  /**
   * Subtle dry woven cloth tap + fingertip brush when touching the hardcover.
   */
  public playCoverTouch(): void {
    const nowMs = performance.now();
    if (nowMs - this.lastTouchAt < 75) return;
    this.lastTouchAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const t = ctx.currentTime;

    // 1. Soft muted board tap (low resonance)
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();
    osc.type = 'triangle';
    const baseFreq = 138 + this.randomOffset(14);
    osc.frequency.setValueAtTime(baseFreq, t);
    osc.frequency.exponentialRampToValueAtTime(58, t + 0.065);

    oscGain.gain.setValueAtTime(0.0001, t);
    oscGain.gain.linearRampToValueAtTime(0.075, t + 0.008);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);

    osc.connect(oscGain);
    oscGain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.08);

    // 2. Woven linen fabric friction grain
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(780 + this.randomOffset(90), t);
    filter.Q.setValueAtTime(1.1, t);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.06, t + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.095);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start(t, Math.random() * 0.4, 0.11);
  }

  /**
   * Delicate dry cotton-paper fingertip touch/grip sound.
   */
  public playPageTouch(): void {
    const nowMs = performance.now();
    if (nowMs - this.lastTouchAt < 75) return;
    this.lastTouchAt = nowMs;

    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1350 + this.randomOffset(160), t);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2450 + this.randomOffset(260), t);
    bp.Q.setValueAtTime(1.4, t);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(0.048, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.075);

    src.connect(hp);
    hp.connect(bp);
    bp.connect(gain);
    gain.connect(ctx.destination);
    src.start(t, Math.random() * 0.5, 0.085);
  }

  /**
   * Realistic vintage paper page turn: lift crispness + sweeping air rustle + soft settle.
   */
  public playPageFlip(direction: 'next' | 'prev' = 'next', intensity = 1): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const t = ctx.currentTime;
    const dur = 0.31 + this.randomOffset(0.03);
    const amp = Math.min(1.25, Math.max(0.55, intensity));

    // Layer 1: Main sweeping paper rustle
    const sweepSrc = ctx.createBufferSource();
    sweepSrc.buffer = this.noiseBuffer;

    const sweepFilter = ctx.createBiquadFilter();
    sweepFilter.type = 'bandpass';
    const startFreq = direction === 'next' ? 1050 : 1450;
    const peakFreq = direction === 'next' ? 2350 : 1850;
    const endFreq = direction === 'next' ? 820 : 720;

    sweepFilter.frequency.setValueAtTime(startFreq + this.randomOffset(90), t);
    sweepFilter.frequency.exponentialRampToValueAtTime(peakFreq + this.randomOffset(120), t + dur * 0.42);
    sweepFilter.frequency.exponentialRampToValueAtTime(endFreq, t + dur);
    sweepFilter.Q.setValueAtTime(0.95, t);

    const sweepGain = ctx.createGain();
    sweepGain.gain.setValueAtTime(0.0001, t);
    sweepGain.gain.linearRampToValueAtTime(0.14 * amp, t + dur * 0.28);
    sweepGain.gain.linearRampToValueAtTime(0.11 * amp, t + dur * 0.62);
    sweepGain.gain.exponentialRampToValueAtTime(0.0001, t + dur);

    sweepSrc.connect(sweepFilter);
    sweepFilter.connect(sweepGain);
    sweepGain.connect(ctx.destination);
    sweepSrc.start(t, Math.random() * 0.4, dur + 0.03);

    // Layer 2: Crisp high-frequency cotton fiber crinkle as the sheet arches mid-turn
    const crinkleSrc = ctx.createBufferSource();
    crinkleSrc.buffer = this.noiseBuffer;

    const crinkleFilter = ctx.createBiquadFilter();
    crinkleFilter.type = 'highpass';
    crinkleFilter.frequency.setValueAtTime(3200 + this.randomOffset(280), t);

    const crinkleGain = ctx.createGain();
    crinkleGain.gain.setValueAtTime(0.0001, t + 0.03);
    crinkleGain.gain.linearRampToValueAtTime(0.055 * amp, t + dur * 0.36);
    crinkleGain.gain.exponentialRampToValueAtTime(0.0001, t + dur * 0.78);

    crinkleSrc.connect(crinkleFilter);
    crinkleFilter.connect(crinkleGain);
    crinkleGain.connect(ctx.destination);
    crinkleSrc.start(t + 0.025, Math.random() * 0.5, dur * 0.8);

    // Layer 3: Gentle paper settle against the opposite stack
    const settleTime = t + dur * 0.76;
    const settleOsc = ctx.createOscillator();
    const settleGain = ctx.createGain();
    settleOsc.type = 'sine';
    settleOsc.frequency.setValueAtTime(160 + this.randomOffset(15), settleTime);
    settleOsc.frequency.exponentialRampToValueAtTime(68, settleTime + 0.055);

    settleGain.gain.setValueAtTime(0.0001, settleTime);
    settleGain.gain.linearRampToValueAtTime(0.035 * amp, settleTime + 0.008);
    settleGain.gain.exponentialRampToValueAtTime(0.0001, settleTime + 0.065);

    settleOsc.connect(settleGain);
    settleGain.connect(ctx.destination);
    settleOsc.start(settleTime);
    settleOsc.stop(settleTime + 0.07);
  }

  /**
   * Distinct weighty, muffled hardcover closing thud + brief displaced air puff.
   */
  public playBookClose(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.noiseBuffer) return;

    const t = ctx.currentTime;

    // 1. Brief pre-impact air whoosh as the heavy board swings shut
    const whooshSrc = ctx.createBufferSource();
    whooshSrc.buffer = this.noiseBuffer;

    const whooshFilter = ctx.createBiquadFilter();
    whooshFilter.type = 'bandpass';
    whooshFilter.frequency.setValueAtTime(920, t);
    whooshFilter.frequency.exponentialRampToValueAtTime(340, t + 0.14);
    whooshFilter.Q.setValueAtTime(0.8, t);

    const whooshGain = ctx.createGain();
    whooshGain.gain.setValueAtTime(0.0001, t);
    whooshGain.gain.linearRampToValueAtTime(0.085, t + 0.06);
    whooshGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.15);

    whooshSrc.connect(whooshFilter);
    whooshFilter.connect(whooshGain);
    whooshGain.connect(ctx.destination);
    whooshSrc.start(t, Math.random() * 0.3, 0.17);

    // 2. Deep cushioned cloth-hardcover impact thud
    const impactAt = t + 0.11;
    const thudOsc = ctx.createOscillator();
    const thudGain = ctx.createGain();
    thudOsc.type = 'sine';
    thudOsc.frequency.setValueAtTime(124 + this.randomOffset(10), impactAt);
    thudOsc.frequency.exponentialRampToValueAtTime(42, impactAt + 0.14);

    thudGain.gain.setValueAtTime(0.0001, impactAt);
    thudGain.gain.linearRampToValueAtTime(0.24, impactAt + 0.012);
    thudGain.gain.exponentialRampToValueAtTime(0.0001, impactAt + 0.19);

    thudOsc.connect(thudGain);
    thudGain.connect(ctx.destination);
    thudOsc.start(impactAt);
    thudOsc.stop(impactAt + 0.2);

    // 3. Soft compressed air & paper-edge puff right at closure
    const puffSrc = ctx.createBufferSource();
    puffSrc.buffer = this.noiseBuffer;

    const puffFilter = ctx.createBiquadFilter();
    puffFilter.type = 'lowpass';
    puffFilter.frequency.setValueAtTime(640 + this.randomOffset(50), impactAt);
    puffFilter.frequency.exponentialRampToValueAtTime(190, impactAt + 0.13);

    const puffGain = ctx.createGain();
    puffGain.gain.setValueAtTime(0.0001, impactAt);
    puffGain.gain.linearRampToValueAtTime(0.15, impactAt + 0.014);
    puffGain.gain.exponentialRampToValueAtTime(0.0001, impactAt + 0.15);

    puffSrc.connect(puffFilter);
    puffFilter.connect(puffGain);
    puffGain.connect(ctx.destination);
    puffSrc.start(impactAt, Math.random() * 0.4, 0.17);
  }
}

export const notebookSounds = new NotebookSoundEngine();
