// Simple sound manager using WebAudio; audio files are lazy loaded
export async function playSound(src, volume = 0.12) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const res = await fetch(src)
    const buf = await res.arrayBuffer()
    const audioBuf = await ctx.decodeAudioData(buf)
    const node = ctx.createBufferSource()
    node.buffer = audioBuf
    const gain = ctx.createGain()
    gain.gain.value = volume
    node.connect(gain).connect(ctx.destination)
    node.start(0)
  } catch (e) {
    console.warn('Sound playback failed', e)
  }
}
