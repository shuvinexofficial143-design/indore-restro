import {test} from "node:test";import assert from "node:assert/strict";import {istDay,istDate,weekDates} from "../src/lib/domain/calendar.ts";import {safeMediaKey} from "../src/lib/domain/media.ts";
test("calendar validates IST day and crosses month boundaries",()=>{assert.equal(istDay("2026-02-30"),null);assert.equal(istDay("2026-12-01").start.toISOString(),"2026-11-30T18:30:00.000Z");assert.equal(istDate(new Date("2026-11-30T18:30Z")),"2026-12-01");assert.deepEqual(weekDates("2026-12-29"),["2026-12-29","2026-12-30","2026-12-31","2027-01-01","2027-01-02","2027-01-03","2027-01-04"])});
test("photo library rejects external urls",()=>{assert.equal(safeMediaKey("https://example.org/image","hero"),"hero");assert.equal(safeMediaKey("interior","hero"),"interior")});

import {normalizeLocale,tr} from "../src/lib/domain/locale.ts";
test("locale defaults to English and supports Hindi",()=>{assert.equal(normalizeLocale("fr"),"en");assert.equal(tr(normalizeLocale("hi"),"Menu","मेनू"),"मेनू")});
