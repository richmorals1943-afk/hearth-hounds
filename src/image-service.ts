// Sharp image service, plus CSS object-position percentages.
//
// Cards crop in the browser with object-position, which already accepts
// "50% 20%". Compare, the Breed Finder, and the share image crop in Sharp,
// and Sharp only accepts named positions such as "top". This service cuts
// the percentage window first, then hands the rest to the built-in service.

import sharp from "sharp";
import sharpService from "astro/assets/services/sharp";
import { coverWindow, parsePercentPosition } from "./lib/image-position";

type Transform = {
  width?: number;
  height?: number;
  fit?: string;
  position?: string;
};

const service = {
  ...sharpService,
  async transform(
    inputBuffer: Uint8Array,
    transformOptions: Transform,
    config: unknown,
    logger: unknown,
  ) {
    const position = transformOptions.position;
    const percent = typeof position === "string" ? parsePercentPosition(position) : null;
    const fit = transformOptions.fit ?? "cover";
    if (
      percent &&
      fit === "cover" &&
      transformOptions.width &&
      transformOptions.height
    ) {
      const upright = await sharp(inputBuffer).rotate().toBuffer();
      const meta = await sharp(upright).metadata();
      if (!meta.width || !meta.height) {
        return sharpService.transform(inputBuffer, transformOptions, config, logger);
      }
      const window = coverWindow(
        meta.width,
        meta.height,
        transformOptions.width,
        transformOptions.height,
        percent.x,
        percent.y,
      );
      const cropped = await sharp(upright).extract(window).toBuffer();
      return sharpService.transform(
        cropped,
        { ...transformOptions, position: "center" },
        config,
        logger,
      );
    }
    return sharpService.transform(inputBuffer, transformOptions, config, logger);
  },
};

export default service;
