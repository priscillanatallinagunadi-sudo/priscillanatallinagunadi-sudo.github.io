import * as Tone from "tone";

let started = false;

export async function startDrone() {
  if (started) return;
  started = true;
  await Tone.start();
  const filter = new Tone.Filter(500, "lowpass").toDestination();
  ["C2", "G2", "C3"].forEach((note) => {
    const osc = new Tone.Oscillator(note, "sine").connect(filter);
    osc.volume.value = -26;
    osc.start();
  });
}

export function toggleMute() {
  const out = Tone.getDestination();
  out.mute = !out.mute;
  return out.mute;
}