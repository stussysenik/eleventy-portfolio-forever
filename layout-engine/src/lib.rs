use wasm_bindgen::prelude::*;
use prost::Message;
use kasuari::WeightedRelation::*;
use kasuari::{Solver, Strength, Variable};

mod layout {
    include!(concat!(env!("OUT_DIR"), "/layout.rs"));
}

use layout::{ConstraintBatch, GeometryMap, GeometryEntry};

const GOLDEN_RATIO: f64 = 1.618034;
const PERFECT_FOURTH: f64 = 1.333;
const MIN_BASE_SPACING: f64 = 16.0;

#[wasm_bindgen]
pub struct LayoutEngine {
    viewport_width: f64,
    viewport_height: f64,
}

#[wasm_bindgen]
impl LayoutEngine {
    #[wasm_bindgen(constructor)]
    pub fn new(w: f64, h: f64) -> Self {
        Self {
            viewport_width: w,
            viewport_height: h,
        }
    }

    pub fn update_viewport(&mut self, w: f64, h: f64) {
        self.viewport_width = w;
        self.viewport_height = h;
    }

    /// Decodes protobuf ConstraintBatch bytes, runs Cassowary solver,
    /// returns protobuf-encoded GeometryMap bytes.
    pub fn compute_layout(&mut self, protobuf_bytes: &[u8]) -> Vec<u8> {
        let batch = match ConstraintBatch::decode(protobuf_bytes) {
            Ok(b) => b,
            Err(_) => {
                return encode_empty(self.viewport_width, self.viewport_height);
            }
        };

        let vw = if batch.viewport_width > 0.0 {
            batch.viewport_width as f64
        } else {
            self.viewport_width
        };
        let vh = if batch.viewport_height > 0.0 {
            batch.viewport_height as f64
        } else {
            self.viewport_height
        };

        let mut solver = Solver::new();

        // Base spacing: viewport-driven via golden ratio
        let base = {
            let raw = vw.min(vh) * 0.03;
            raw.max(MIN_BASE_SPACING).min(64.0)
        };
        let gap_x = base * GOLDEN_RATIO;
        let _gap_y = base * PERFECT_FOURTH;

        fn strength(p: i32) -> Strength {
            match p {
                1 => Strength::REQUIRED,
                2 => Strength::STRONG,
                3 => Strength::MEDIUM,
                _ => Strength::WEAK,
            }
        }

        struct Vars {
            x: Variable,
            y: Variable,
            w: Variable,
            h: Variable,
        }

        let mut element_vars: Vec<(String, Vars)> = Vec::new();

        for intent in &batch.intents {
            let x = Variable::new();
            let y = Variable::new();
            let w_var = Variable::new();
            let h_var = Variable::new();
            let s = strength(intent.priority);

            // Min/max width constraints
            if intent.min_width > 0.0 {
                solver.add_constraint(
                    w_var | GE(s) | (intent.min_width as f64)
                ).unwrap_or(());
            }
            if intent.max_width > 0.0 {
                solver.add_constraint(
                    w_var | LE(s) | (intent.max_width as f64)
                ).unwrap_or(());
            }

            // Aspect ratio: w = h * aspect
            if intent.aspect_ratio > 0.0 {
                solver.add_constraint(
                    w_var | EQ(s) | (h_var * intent.aspect_ratio as f64)
                ).unwrap_or(());
            }

            // Text metrics: use measured values from protobuf
            if let Some(ref tm) = intent.text_metrics {
                if tm.measured_width > 0.0 {
                    solver.add_constraint(
                        w_var | EQ(s) | (tm.measured_width as f64)
                    ).unwrap_or(());
                }
                if tm.measured_height > 0.0 {
                    solver.add_constraint(
                        h_var | EQ(s) | (tm.measured_height as f64)
                    ).unwrap_or(());
                }
            }

            // Stay constraints (edit variables for weak positioning)
            solver.add_edit_variable(x, Strength::WEAK).unwrap_or(());
            solver.add_edit_variable(y, Strength::WEAK).unwrap_or(());
            solver.add_edit_variable(w_var, Strength::WEAK).unwrap_or(());
            solver.add_edit_variable(h_var, Strength::WEAK).unwrap_or(());

            element_vars.push((intent.id.clone(), Vars { x, y, w: w_var, h: h_var }));
        }

        // Group layout: distribute elements in same group horizontally
        {
            let mut groups: std::collections::HashMap<String, Vec<usize>> = std::collections::HashMap::new();
            for (i, intent) in batch.intents.iter().enumerate() {
                if !intent.group.is_empty() {
                    groups.entry(intent.group.clone()).or_default().push(i);
                }
            }

            for (_, indices) in &groups {
                let _count = indices.len() as f64;
                for (pos, &idx) in indices.iter().enumerate() {
                    let vars = &element_vars[idx].1;
                    let x_pos = (pos as f64) * (gap_x + 300.0);
                    solver.suggest_value(vars.x, x_pos).unwrap_or(());
                    solver.suggest_value(vars.y, 0.0).unwrap_or(());
                }
            }
        }

        // Build output
        let mut entries = Vec::new();
        for (id, vars) in &element_vars {
            entries.push(GeometryEntry {
                id: id.clone(),
                x: solver.get_value(vars.x) as f32,
                y: solver.get_value(vars.y) as f32,
                w: solver.get_value(vars.w) as f32,
                h: solver.get_value(vars.h) as f32,
                z: 1,
            });
        }

        let result = GeometryMap {
            entries,
            viewport_width: vw as f32,
            viewport_height: vh as f32,
        };

        let mut buf = Vec::new();
        result.encode(&mut buf).unwrap_or(());
        buf
    }
}

fn encode_empty(vw: f64, vh: f64) -> Vec<u8> {
    let result = GeometryMap {
        entries: vec![],
        viewport_width: vw as f32,
        viewport_height: vh as f32,
    };
    let mut buf = Vec::new();
    result.encode(&mut buf).unwrap_or(());
    buf
}
