import { system, world } from "@minecraft/server";

const UPDATE_INTERVAL_TICKS = 20;
const DARKNESS_EFFECT = "darkness";
const DARKNESS_DURATION_SECONDS = 3;
const DARKNESS_AMPLIFIER = 0;
const NIGHT_START_TICK = 12500;
const NIGHT_END_TICK = 23500;

function isNight(timeOfDay) {
  return timeOfDay >= NIGHT_START_TICK && timeOfDay < NIGHT_END_TICK;
}

function updatePlayerTone() {
  const overworld = world.getDimension("overworld");
  const timeOfDay = overworld.getTimeOfDay();
  const night = isNight(timeOfDay);

  for (const player of world.getAllPlayers()) {
    if (night) {
      player.addEffect(DARKNESS_EFFECT, DARKNESS_DURATION_SECONDS, {
        amplifier: DARKNESS_AMPLIFIER,
        showParticles: false
      });
    } else {
      player.removeEffect(DARKNESS_EFFECT);
    }
  }
}

system.runInterval(updatePlayerTone, UPDATE_INTERVAL_TICKS);
