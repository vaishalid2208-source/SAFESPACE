/**
 * SafeSpace Ambient Sound Engine
 * Uses the Web Audio API to synthesize smooth, authentic ambient soundscapes
 * locally in the browser without external network dependencies.
 * 
 * Supported soundscapes:
 * - Rain
 * - Forest
 * - White Noise
 * - Brown Noise
 */

class SoundEngine {
  constructor() {
    this.audioCtx = null;
    this.currentSoundId = null;
    this.activeNodes = [];
    this.masterGain = null;
    this.volume = 0.7;
    this.isPlaying = false;
  }

  initContext() {
    if (!this.audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        this.audioCtx = new AudioContextClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, val));
    if (this.masterGain && this.audioCtx) {
      this.masterGain.gain.setValueAtTime(this.volume, this.audioCtx.currentTime);
    }
  }

  stop() {
    if (this.masterGain && this.audioCtx) {
      try {
        // Smooth fade out over 200ms
        this.masterGain.gain.linearRampToValueAtTime(0.001, this.audioCtx.currentTime + 0.2);
      } catch (e) {
        // fallback
      }
    }

    setTimeout(() => {
      this.activeNodes.forEach(node => {
        try {
          if (node.stop) node.stop();
          if (node.disconnect) node.disconnect();
        } catch (e) {
          // ignore already stopped nodes
        }
      });
      this.activeNodes = [];
      this.currentSoundId = null;
      this.isPlaying = false;
    }, 220);
  }

  play(soundId) {
    this.initContext();
    if (!this.audioCtx) return;

    if (this.isPlaying) {
      this.stop();
    }

    this.currentSoundId = soundId;
    this.isPlaying = true;

    // Create Master Gain with smooth fade in
    this.masterGain = this.audioCtx.createGain();
    this.masterGain.gain.setValueAtTime(0.001, this.audioCtx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, this.audioCtx.currentTime + 0.3);
    this.masterGain.connect(this.audioCtx.destination);
    this.activeNodes.push(this.masterGain);

    switch (soundId) {
      case 'white-noise':
        this.createWhiteNoise();
        break;
      case 'brown-noise':
        this.createBrownNoise();
        break;
      case 'rain':
        this.createRainSound();
        break;
      case 'forest':
        this.createForestSound();
        break;
      default:
        this.createWhiteNoise();
        break;
    }
  }

  createWhiteNoise() {
    const bufferSize = 2 * this.audioCtx.sampleRate;
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const whiteNoise = this.audioCtx.createBufferSource();
    whiteNoise.buffer = noiseBuffer;
    whiteNoise.loop = true;

    // Soft lowpass filter to remove harsh extreme high frequencies
    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 8000;

    whiteNoise.connect(filter);
    filter.connect(this.masterGain);

    whiteNoise.start();
    this.activeNodes.push(whiteNoise, filter);
  }

  createBrownNoise() {
    const bufferSize = 2 * this.audioCtx.sampleRate;
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;

    // Leaky integration for deep 1/f^2 Brown noise
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.02 * white) / 1.02;
      lastOut = output[i];
      output[i] *= 3.5; // Compensate amplitude
    }

    const brownNoise = this.audioCtx.createBufferSource();
    brownNoise.buffer = noiseBuffer;
    brownNoise.loop = true;

    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 500;

    brownNoise.connect(filter);
    filter.connect(this.masterGain);

    brownNoise.start();
    this.activeNodes.push(brownNoise, filter);
  }

  createRainSound() {
    // Rain is modeled by pink/brown noise with bandpass filtering and gentle modulation
    const bufferSize = 2 * this.audioCtx.sampleRate;
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.05;
      b1 = 0.985 * b1 + white * 0.11;
      b2 = 0.950 * b2 + white * 0.25;
      output[i] = (b0 + b1 + b2) * 0.3;
    }

    const rainSource = this.audioCtx.createBufferSource();
    rainSource.buffer = noiseBuffer;
    rainSource.loop = true;

    // Bandpass filter centered on rainfall hiss
    const bandpass = this.audioCtx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1400;
    bandpass.Q.value = 0.8;

    // Second lowpass filter for gentle rain body
    const lowpass = this.audioCtx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.value = 3500;

    rainSource.connect(bandpass);
    bandpass.connect(lowpass);
    lowpass.connect(this.masterGain);

    rainSource.start();
    this.activeNodes.push(rainSource, bandpass, lowpass);
  }

  createForestSound() {
    // Forest: soft wind breeze noise + peaceful filtered resonance
    const bufferSize = 2 * this.audioCtx.sampleRate;
    const noiseBuffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + 0.015 * white) / 1.015;
      lastOut = output[i];
      output[i] *= 3.0;
    }

    const breeze = this.audioCtx.createBufferSource();
    breeze.buffer = noiseBuffer;
    breeze.loop = true;

    const filter = this.audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 450;

    // Slow LFO for breeze swelling
    const lfo = this.audioCtx.createOscillator();
    lfo.frequency.value = 0.2; // 0.2 Hz slow breeze
    const lfoGain = this.audioCtx.createGain();
    lfoGain.gain.value = 150;

    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);

    breeze.connect(filter);
    filter.connect(this.masterGain);

    breeze.start();
    lfo.start();
    this.activeNodes.push(breeze, filter, lfo, lfoGain);
  }
}

export const soundEngine = new SoundEngine();
