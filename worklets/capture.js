// Runs in an AudioContext created at 16 kHz: the browser resamples the source for us.
// Emits 100 ms frames (1600 samples) of PCM16 plus the frame's RMS level.
class CaptureProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.frame = new Int16Array(1600);
    this.index = 0;
    this.sumSquares = 0;
  }

  process(inputs) {
    const input = inputs[0];
    if (!input || input.length === 0) return true;
    const channels = input.length;
    const length = input[0].length;
    for (let i = 0; i < length; i++) {
      // Down-mix to mono.
      let sample = 0;
      for (let c = 0; c < channels; c++) sample += input[c][i];
      sample /= channels;
      if (sample > 1) sample = 1;
      else if (sample < -1) sample = -1;
      this.sumSquares += sample * sample;
      this.frame[this.index++] = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
      if (this.index === this.frame.length) {
        const rms = Math.sqrt(this.sumSquares / this.frame.length);
        const out = this.frame;
        this.port.postMessage({ pcm: out.buffer, rms }, [out.buffer]);
        this.frame = new Int16Array(1600);
        this.index = 0;
        this.sumSquares = 0;
      }
    }
    return true;
  }
}

registerProcessor('parley-capture', CaptureProcessor);
