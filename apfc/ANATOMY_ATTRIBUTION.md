# APFC interactive anatomy source

The geometry used by APFC is the web-optimized Z-Anatomy model published by [Anatomy Explorer](https://github.com/ArianArsenal/anatomy-explorer), revision `8375d6ce7fec36e677c0eda66cae829ba55a4717`. The seven GLB files are loaded directly from the pinned public repository; no geometry is modified or redistributed in this repository. Their combined size is 15,508,872 bytes. APFC uses its own Three.js renderer, camera, markers, educational descriptions and material choices.

- Z-Anatomy by Gauthier Kervyn and Marcin Zielinski, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- BodyParts3D © Database Center for Life Science, [CC BY-SA 2.1 Japan](https://creativecommons.org/licenses/by-sa/2.1/jp/) as stated by the upstream project's credits.
- Converted and simplified GLBs by Anatomy Explorer, published under CC BY-SA 4.0 in the [source credits](https://github.com/ArianArsenal/anatomy-explorer/blob/8375d6ce7fec36e677c0eda66cae829ba55a4717/CREDITS.md). [Original Z-Anatomy project](https://github.com/Z-Anatomy/Models-of-human-anatomy).
- Three.js 0.180.0, MIT, loaded through esm.sh.

The upstream source states that some sheets, including fascia and joint capsules, were excluded. This is an adult male educational reference, not a diagnostic model. APFC verified the names of all configured bilateral and midline hotspots against the actual GLB JSON headers; clinical copy and visual alignment need specialist and browser review. Both circulation files are shown together, because their names and several source vessel labels are inconsistent. X-ray style is a transparency visualization, not an X-ray image. Confirm the provenance and commercial reuse rights of all upstream structures before a public clinic launch. Retain source attribution and CC BY-SA licensing when redistributing geometry or derivatives.

Runtime requires network access to the pinned GitHub asset URLs and esm.sh. Large binary upload was not supported by the integration. For deployment, the same seven unmodified GLBs can be self-hosted and BASE updated accordingly; retain credits and licenses. Verify WebGL support, npm build/lint, mobile memory, and hotspot placement before release.
