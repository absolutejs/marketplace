import { describe, expect, test } from "bun:test";
import { Type } from "typebox";
import { manifest } from "../src/manifest";

describe("manifest schemas are typebox 1.x", () => {
  test("settings is a typebox 1.x object", () => {
    expect(Type.IsObject(manifest.settings)).toBe(true);
  });
  test("every tool input is a typebox 1.x object or union", () => {
    for (const [name, tool] of Object.entries(manifest.tools ?? {})) {
      expect({ name, ok: Type.IsObject(tool.input) || Type.IsUnion(tool.input) }).toEqual({ name, ok: true });
    }
  });
  test("block props, data source and event schemas are typebox 1.x objects", () => {
    for (const block of manifest.product?.blocks ?? []) {
      expect({ id: block.id, ok: Type.IsObject(block.props) }).toEqual({ id: block.id, ok: true });
    }
    for (const source of manifest.product?.dataSources ?? []) {
      expect({ id: source.id, ok: Type.IsObject(source.schema) }).toEqual({ id: source.id, ok: true });
    }
    for (const event of manifest.product?.events ?? []) {
      expect({ id: event.id, ok: Type.IsObject(event.schema) }).toEqual({ id: event.id, ok: true });
    }
  });
});
