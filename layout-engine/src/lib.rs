use wasm_bindgen::prelude::*;
use kasuari::{Solver, Variable, Strength};
use taffy::prelude::*;
use taffy::TaffyTree;
use rapier2d::prelude::*;

// 1.618034
const GOLDEN_RATIO: f64 = 1.618034;
// 1.333
const PERFECT_FOURTH: f64 = 1.333;

#[wasm_bindgen]
pub struct LayoutEngine {
    solver: Solver,
    taffy: TaffyTree,
    physics_world: DefaultPhysicsIntegration, // basic rapier placeholder
    
    // Variables for functional visual reactive programming
    viewport_width: Variable,
    viewport_height: Variable,
    base_spacing: Variable,
    
    // Negative space tension variables
    gap_x: Variable,
    gap_y: Variable,
}

// A simple struct to bundle physics state just to show integration intent
struct DefaultPhysicsIntegration {
    rigid_body_set: RigidBodySet,
    collider_set: ColliderSet,
    integration_parameters: IntegrationParameters,
    physics_pipeline: PhysicsPipeline,
    island_manager: IslandManager,
    broad_phase: BroadPhaseMultiSap,
    narrow_phase: NarrowPhase,
    impulse_joint_set: ImpulseJointSet,
    multibody_joint_set: MultibodyJointSet,
    ccd_solver: CCDSolver,
    query_pipeline: QueryPipeline,
}

impl DefaultPhysicsIntegration {
    fn new() -> Self {
        Self {
            rigid_body_set: RigidBodySet::new(),
            collider_set: ColliderSet::new(),
            integration_parameters: IntegrationParameters::default(),
            physics_pipeline: PhysicsPipeline::new(),
            island_manager: IslandManager::new(),
            broad_phase: BroadPhaseMultiSap::new(),
            narrow_phase: NarrowPhase::new(),
            impulse_joint_set: ImpulseJointSet::new(),
            multibody_joint_set: MultibodyJointSet::new(),
            ccd_solver: CCDSolver::new(),
            query_pipeline: QueryPipeline::new(),
        }
    }
}

#[wasm_bindgen]
impl LayoutEngine {
    #[wasm_bindgen(constructor)]
    pub fn new(w: f64, h: f64) -> Self {
        let mut solver = Solver::new();
        
        let viewport_width = Variable::new();
        let viewport_height = Variable::new();
        let base_spacing = Variable::new();
        let gap_x = Variable::new();
        let gap_y = Variable::new();

        solver.add_edit_variable(viewport_width, Strength::STRONG).unwrap();
        solver.add_edit_variable(viewport_height, Strength::STRONG).unwrap();
        solver.suggest_value(viewport_width, w).unwrap();
        solver.suggest_value(viewport_height, h).unwrap();

        // Implement the constraint logic: base_spacing should scale with viewport
        // Base space tension equation: base_spacing >= 16.0
        // gap_x = base_spacing * GOLDEN_RATIO
        // gap_y = base_spacing * PERFECT_FOURTH
        
        Self {
            solver,
            taffy: TaffyTree::new(),
            physics_world: DefaultPhysicsIntegration::new(),
            viewport_width,
            viewport_height,
            base_spacing,
            gap_x,
            gap_y,
        }
    }

    pub fn update_viewport(&mut self, w: f64, h: f64) {
        self.solver.suggest_value(self.viewport_width, w).unwrap();
        self.solver.suggest_value(self.viewport_height, h).unwrap();
        // Here we would recalculate tension variables and Taffy grid limits
    }

    pub fn get_calculated_gap_x(&self) -> f64 {
        // Return computed negative space width
        self.solver.get_value(self.gap_x)
    }

    pub fn step_physics(&mut self) {
        let gravity = vector![0.0, -9.81];
        self.physics_world.physics_pipeline.step(
            &gravity,
            &self.physics_world.integration_parameters,
            &mut self.physics_world.island_manager,
            &mut self.physics_world.broad_phase,
            &mut self.physics_world.narrow_phase,
            &mut self.physics_world.rigid_body_set,
            &mut self.physics_world.collider_set,
            &mut self.physics_world.impulse_joint_set,
            &mut self.physics_world.multibody_joint_set,
            &mut self.physics_world.ccd_solver,
            Some(&mut self.physics_world.query_pipeline),
            &(),
            &(),
        );
    }
}
