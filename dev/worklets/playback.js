// Plays queued Float32 chunks in an AudioContext created at 24 kHz (Gemini's output rate).
class PlaybackProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.queue = [];
    this.offset = 0;
    this.port.onmessage = (event) => {
      if (event.data === 'clear') {
        this.queue = [];
        this.offset = 0;
      } else if (event.data instanceof Float32Array) {
        this.queue.push(event.data);
      }
    };
  }

  process(_inputs, outputs) {
    const channel = outputs[0][0];
    let i = 0;
    while (i < channel.length && this.queue.length > 0) {
      const current = this.queue[0];
      const n = Math.min(channel.length - i, current.length - this.offset);
      channel.set(current.subarray(this.offset, this.offset + n), i);
      i += n;
      this.offset += n;
      if (this.offset >= current.length) {
        this.queue.shift();
        this.offset = 0;
      }
    }
    channel.fill(0, i);
    return true;
  }
}

registerProcessor('parley-playback', PlaybackProcessor);
