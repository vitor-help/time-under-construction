# Time Under Construction — Desktop 1.0.9

Created by **Vitor Myra Moreira**, a technology, open-source and innovation enthusiast.

Experimental Cinnamon desklet with pixel-art construction workers, animated clock transitions, supervisor visits, local sound effects and weather. Includes 230 conversation pairs per language (Brazilian Portuguese, English, Spanish, Simplified Chinese).

Extract the ZIP and run `bash install.sh` from the extracted folder. It replaces the prior desklet files while leaving Cinnamon preferences untouched. Restart Cinnamon, then add the desklet in `cinnamon-settings desklets` if needed. Optional packages: `pulseaudio-utils`, `curl`, `fonts-noto-cjk`.

Right-click to configure language, size, frame rate, sound, clock/date format, temperature units, city search and selected fixed holiday dates. Native Cinnamon settings follow the system locale. Weather is outdoor data from Open-Meteo, not a local sensor; city search uses Open-Meteo geocoding. The closest matching search result is selected by country priority, so verify the coordinates for ambiguous names. Holiday coverage is partial and excludes movable holidays.

The engine and JavaScript syntax were tested in isolation with Node; Cinnamon UI, sound, Pango rendering and network requests have not been tested on the target desktop. The crane is decorative. See README.md for details. Community submission still requires on-device testing, a license, screenshot and the official repository review.

V1.6: native settings bindings and periodic settings reload fallback; preserves the existing settings schema and UUID. Native settings labels follow the Cinnamon locale.

## V1.9
New UUID `time-under-construction@vitor` isolates legacy cached copies. Remove the old instance in Cinnamon Settings before installation; add the new Time Under Construction desklet after restarting Cinnamon. Old settings are retained on disk but not automatically migrated. Version marker v1.9 appears in the footer. Apply logs the effective preferences.
