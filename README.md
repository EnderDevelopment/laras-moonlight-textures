# TimeTone Dynamic World Lighting

TimeTone is a Minecraft Bedrock add-on that follows the Overworld day cycle. During the night window, it applies a short, invisible Darkness effect to players, making the world feel darker and moodier; during the day, it removes that effect so visibility returns to normal. It is a script-based behavior pack paired with a companion resource pack, and it does not target mobs, animals, villagers, or other living entities.

## Install

1. Build or obtain the packaged add-on as `TimeTone.mcaddon`.
2. Open the `.mcaddon` file on a device running Minecraft Bedrock Edition. Minecraft will import both packs automatically.
3. Create a new world or edit an existing one.
4. In the world settings, activate both the TimeTone behavior pack and the TimeTone resource pack.
5. Enable the required experiment for script modules if your version asks for it, then start the world.

## Use

1. Enter the world and play normally. No commands or configuration are needed.
2. The script checks the Overworld time once per second.
3. Between tick 12500 and 23499 (night), each player automatically receives a short, invisible Darkness effect that is refreshed continuously, so night stays dark.
4. When the time leaves the night window (day), the effect is removed automatically and visibility returns to normal.
5. To stop the effect, simply deactivate the behavior pack in the world settings. The add-on never applies permanent effects and never modifies mobs or other living entities.

Note: Bedrock does not provide a supported Script API operation for recoloring every vanilla block texture at runtime, so this add-on implements the supported in-game lighting approximation: player visibility changes with the day cycle while mobs and living entities are left unchanged. No vanilla texture PNGs are overwritten.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/b0e9db47-6932-412a-916d-919cc07faeb3?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=b0e9db47-6932-412a-916d-919cc07faeb3
