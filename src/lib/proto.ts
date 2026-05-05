import protobuf from "protobufjs";

const root = protobuf.Root.fromJSON({
  nested: {
    layout: {
      nested: {
        ConstraintBatch: {
          fields: {
            intents: { rule: "repeated", type: "ConstraintIntent", id: 1 },
            viewportWidth: { type: "float", id: 2 },
            viewportHeight: { type: "float", id: 3 },
          },
        },
        ConstraintIntent: {
          fields: {
            id: { type: "string", id: 1 },
            type: { type: "string", id: 2 },
            minWidth: { type: "float", id: 3 },
            maxWidth: { type: "float", id: 4 },
            aspectRatio: { type: "float", id: 5 },
            priority: { type: "int32", id: 6 },
            group: { type: "string", id: 7 },
            constraints: { rule: "repeated", type: "string", id: 8 },
            textMetrics: { type: "TextMetrics", id: 9 },
          },
        },
        TextMetrics: {
          fields: {
            text: { type: "string", id: 1 },
            font: { type: "string", id: 2 },
            measuredWidth: { type: "float", id: 3 },
            measuredHeight: { type: "float", id: 4 },
            lineCount: { type: "int32", id: 5 },
          },
        },
        GeometryMap: {
          fields: {
            entries: { rule: "repeated", type: "GeometryEntry", id: 1 },
            viewportWidth: { type: "float", id: 2 },
            viewportHeight: { type: "float", id: 3 },
          },
        },
        GeometryEntry: {
          fields: {
            id: { type: "string", id: 1 },
            x: { type: "float", id: 2 },
            y: { type: "float", id: 3 },
            w: { type: "float", id: 4 },
            h: { type: "float", id: 5 },
            z: { type: "int32", id: 6 },
          },
        },
      },
    },
  },
});

const ConstraintBatch = root.lookupType("layout.ConstraintBatch");
const GeometryMap = root.lookupType("layout.GeometryMap");

export interface ConstraintIntent {
  id: string;
  type: string;
  minWidth: number;
  maxWidth: number;
  aspectRatio: number;
  priority: number;
  group: string;
  constraints: string[];
  textMetrics: TextMetrics | null;
}

export interface TextMetrics {
  text: string;
  font: string;
  measuredWidth: number;
  measuredHeight: number;
  lineCount: number;
}

export interface GeometryEntry {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
}

export interface GeometryMapOutput {
  entries: GeometryEntry[];
  viewportWidth: number;
  viewportHeight: number;
}

export function encodeConstraintBatch(
  intents: ConstraintIntent[],
  viewportWidth: number,
  viewportHeight: number,
): Uint8Array {
  const message = ConstraintBatch.create({
    intents: intents.map((i) => ({
      id: i.id,
      type: i.type,
      minWidth: i.minWidth,
      maxWidth: i.maxWidth,
      aspectRatio: i.aspectRatio,
      priority: i.priority,
      group: i.group,
      constraints: i.constraints,
      textMetrics: i.textMetrics
        ? {
            text: i.textMetrics.text,
            font: i.textMetrics.font,
            measuredWidth: i.textMetrics.measuredWidth,
            measuredHeight: i.textMetrics.measuredHeight,
            lineCount: i.textMetrics.lineCount,
          }
        : null,
    })),
    viewportWidth,
    viewportHeight,
  });
  return ConstraintBatch.encode(message).finish();
}

export function decodeGeometryMap(bytes: Uint8Array): GeometryMapOutput {
  const message = GeometryMap.decode(bytes);
  const obj = GeometryMap.toObject(message, {
    defaults: true,
    arrays: true,
  }) as any;
  return {
    entries: (obj.entries || []).map((e: any) => ({
      id: e.id,
      x: e.x,
      y: e.y,
      w: e.w,
      h: e.h,
      z: e.z,
    })),
    viewportWidth: obj.viewportWidth,
    viewportHeight: obj.viewportHeight,
  };
}
