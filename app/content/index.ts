import type { Locale } from "../config/locales.ts";
import { az } from "./az.ts";
import { en } from "./en.ts";
import { ru } from "./ru.ts";
import type { SiteCopy } from "./shared.ts";

export const content = { az, ru, en } satisfies Record<Locale, SiteCopy>;
