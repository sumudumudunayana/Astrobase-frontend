export interface Course {
  courseId: string;
  title: string;
  description: string;
  category: string;
  difficulty: string;
  estimatedDurationMinutes: number;
  moduleCount: number;
  createdAt: string;
}

export interface TrainingModule {
  trainingModuleId: string;
  courseId: string;
  moduleNumber: number;
  title: string;
  description: string;
  difficulty: string;
  estimatedDurationMinutes: number;
  lessonCount: number;
  completedLessonsCount: number;
  progressPercentage: number;
  isAvailable: boolean;
}

export interface LessonSummary {
  lessonId: string;
  trainingModuleId: string;
  lessonNumber: number;
  title: string;
  description: string;
  estimatedDurationMinutes: number;
  sortOrder: number;
  isCompleted: boolean;
  completedAt: string | null;
  lastAccessedAt: string | null;
  hasQuizAttempt: boolean;
  bestScore: number | null;
  totalQuestions: number | null;
}

export interface LessonSection {
  lessonSectionId: string;
  lessonId: string;
  title: string;
  content: string;
  sectionType:
    | "introduction"
    | "theory"
    | "deep_dive"
    | "illustration"
    | "key_takeaway"
    | "references"
    | string;
  sortOrder: number;
}

export interface LessonDetail {
  lessonId: string;
  trainingModuleId: string;
  lessonNumber: number;
  title: string;
  description: string;
  content: string;
  estimatedDurationMinutes: number;
  sortOrder: number;
  isCompleted: boolean;
  completedAt: string | null;
  lastAccessedAt: string | null;
  sections: LessonSection[];
  questionCount: number;
  hasQuizAttempt: boolean;
  bestScore: number | null;
  practicalExercise?: PracticalExercise | null;
}

export interface PracticalExercise {
  practicalExerciseId: string;
  lessonId: string;
  exerciseNumber: number;
  title: string;
  scenario: string;
  learningObjective: string;
  initialConditions: string; // JSON string
  availableActions: string; // JSON string
  evaluationCriteria: string; // JSON string
  sortOrder: number;
  hasAttempt: boolean;
  bestScore?: number | null;
  isPassed: boolean;
}

export interface SubmitExerciseRequest {
  actionHistory?: string;
  decisions: Record<string, string>;
}

export interface SubmitExerciseResponse {
  score: number;
  isPassed: boolean;
  feedback: string;
  systemOutcome: string;
  debriefing: string;
}

export interface AssessmentQuestion {
  assessmentQuestionId: string;
  lessonId: string;
  questionText: string;
  options: string[];
  sortOrder: number;
}

export interface QuestionFeedback {
  assessmentQuestionId: string;
  questionText: string;
  selectedOptionIndex: number;
  correctOptionIndex: number;
  isCorrect: boolean;
  explanation: string;
}

export interface SubmitQuizResponse {
  score: number;
  totalQuestions: number;
  percentage: number;
  passed: boolean;
  lessonCompleted: boolean;
  feedback: QuestionFeedback[];
}

export interface LearnerProgress {
  learnerId: string;
  totalModules: number;
  completedModules: number;
  totalLessons: number;
  completedLessons: number;
  overallProgressPercent: number;
  currentTrainingLevel: string;
  activeModuleTitle: string;
  activeModuleProgressPercent: number;
  totalEstimatedMinutes: number;
  completedMinutes: number;
}

export interface LearnerActivity {
  activityId: string;
  activityType: "LessonCompleted" | "QuizAttempt" | "LessonStarted" | string;
  title: string;
  description: string;
  timestamp: string;
  score?: number | null;
  totalQuestions?: number | null;
}

// ==========================================
// MODULE 03: EVA & ASTRONAUT OPERATIONS
// ==========================================

export interface EvaConsumables {
  oxygenPercent: number; // Illustrative training value
  batteryPercent: number;
  suitPressureKpa: number; // 29.6 kPa (4.3 psi) nominal EMU
  co2WashoutMmhg: number;
  coolingLoopTempC: number;
}

export interface EvaScenario {
  scenarioId: string;
  title: string;
  environment: string;
  briefing: string;
  estimatedDurationMinutes: number;
  maxTetherLengthMeters: number;
  objectives: string[];
  requiredTools: string[];
  initialConsumables: EvaConsumables;
}

export interface EvaChecklistItem {
  itemId: string;
  category:
    | "SUIT_INTEGRITY"
    | "OXYGEN_PRESSURE"
    | "COMMUNICATION"
    | "TETHER_ANCHOR"
    | "TOOL_TETHER"
    | "AIRLOCK_DEPRESS";
  title: string;
  description: string;
  isMandatory: boolean;
  isVerified: boolean;
}

export interface EvaActionRequest {
  actionType:
    | "MOVE"
    | "INSPECT_EQUIPMENT"
    | "ATTACH_TETHER"
    | "SELECT_TOOL"
    | "EXECUTE_REPAIR"
    | "RETURN_AIRLOCK";
  positionX?: number;
  positionY?: number;
  positionZ?: number;
  selectedTool?: string;
  targetObjectId?: string;
  parameters?: Record<string, string>;
}

export interface EvaActionResponse {
  success: boolean;
  message: string;
  currentOxygenPercent: number;
  currentBatteryPercent: number;
  currentTetherLengthMeters: number;
  tetherTensionNewtons: number;
  safetyLevel: "NOMINAL" | "CAUTION" | "CRITICAL_WARNING";
  activeWarnings: string[];
  completedObjectives: string[];
  isReadyToEgress: boolean;
  isMissionAccomplished: boolean;
}

export interface EvaCompleteRequest {
  verifiedChecklistItems: string[];
  completedTasks: string[];
  trainingMode: "GUIDED" | "INDEPENDENT";
  operatorDecisions?: Record<string, string>;
}

export interface EvaCompleteResponse {
  score: number;
  isPassed: boolean;
  certificationStatus: string;
  completedObjectives: string[];
  safetyViolations: string[];
  improvementRecommendations: string[];
  flightDirectorDebrief: string;
}

// ==========================================
// MODULE 04: EMERGENCY RESPONSE & SAFETY
// ==========================================

export interface EmergencyEnvironment {
  cabinPressureKpa: number;
  oxygenPercent: number;
  co2PartialPressureMmhg: number;
  temperatureC: number;
  smokeObscurationPercent: number;
  radiationDoseRateMicroSvHr: number;
  compartmentIntegrity:
    | "SEALED"
    | "DECOMPRESSING"
    | "VENTING"
    | "ISOLATED"
    | "BREACHED"
    | string;
  pressureTrend:
    | "STABLE"
    | "FALLING_FAST"
    | "FALLING_SLOW"
    | "RECOVERING"
    | "STABILIZING"
    | string;
}

export interface EmergencySystemStatus {
  masterAlarmActive: boolean;
  masterAlarmSilenced: boolean;
  ventilationActive: boolean;
  fireExtinguisherDischarged: boolean;
  isolationHatchClosed: boolean;
  mainBusPowerNominal: boolean;
  backupPowerActive: boolean;
  coolingLoopNominal: boolean;
  stormShelterConfigured: boolean;
  toxicScrubberActive: boolean;
  evacuationVehicleReady: boolean;
  warningMessage: string;
}

export interface EmergencyCrewMember {
  crewMemberId: string;
  name: string;
  role: string;
  heartRateBpm: number;
  spO2Percent: number;
  maskEquipped: boolean;
  location: string;
  medicalCondition:
    | "NOMINAL"
    | "ELEVATED_HEART_RATE"
    | "HYPOXIC"
    | "SMOKE_INHALATION"
    | "DCS_SYMPTOMS"
    | "STATION_EVACUATION_READY"
    | "RECOVERING"
    | string;
}

export interface EmergencyCommMessage {
  messageId: string;
  sender:
    | "CREW"
    | "CAPCOM"
    | "FLIGHT_DIRECTOR"
    | "FLIGHT_SURGEON"
    | "AUTOMATED_SAFETY"
    | string;
  channel: string;
  text: string;
  timestampUtc: string;
}

export interface EmergencyScenario {
  scenarioId: string;
  scenarioCode: string;
  title: string;
  emergencyType:
    | "PRESSURE_LOSS"
    | "OXYGEN_LEAK"
    | "FIRE_SMOKE"
    | "RADIATION_EVENT"
    | "EQUIPMENT_MALFUNCTION"
    | "MEDICAL_EMERGENCY"
    | "EMERGENCY_EVACUATION"
    | string;
  severity: "CAUTION" | "WARNING" | "CRITICAL" | "CATASTROPHIC" | string;
  location: string;
  briefing: string;
  estimatedDurationMinutes: number;
  timeLimitSeconds: number;
  objectives: string[];
  availableActions: string[];
  environment: EmergencyEnvironment;
  systemStatus: EmergencySystemStatus;
  crewStatus: EmergencyCrewMember[];
  commHistory: EmergencyCommMessage[];
}

export interface EmergencyActionRequest {
  actionCode: string;
  targetSubsystem?: string;
  compartment?: string;
  parameters?: Record<string, string>;
}

export interface EmergencyActionResponse {
  success: boolean;
  feedbackMessage: string;
  hazardRate: "CRITICAL" | "ESCALATING" | "STABILIZING" | "STABLE";
  environment: EmergencyEnvironment;
  systemStatus: EmergencySystemStatus;
  crewStatus: EmergencyCrewMember[];
  activeAlarms: string[];
  completedObjectives: string[];
  isResolved: boolean;
  isFailed: boolean;
  failureReason?: string | null;
}

export interface EmergencyCommRequest {
  messageText: string;
  targetRecipient: "CAPCOM" | "FLIGHT_SURGEON" | "CREW" | string;
}

export interface EmergencyCompleteRequest {
  executedChecklistItems: string[];
  evacuationUndocked: boolean;
  crewDecisions?: Record<string, string>;
}

export interface EmergencyCompleteResponse {
  score: number;
  isPassed: boolean;
  emergencyCertification: string;
  elapsedSeconds: number;
  protocolAdherencePercent: number;
  crewSurvivalScore: number;
  completedObjectives: string[];
  safetyViolations: string[];
  recommendations: string[];
  flightDirectorDebrief: string;
}

// ==========================================
// MODULE 05: PLANETARY SCIENCE & EXPLORATION
// ==========================================

export interface PlanetaryEnvironment {
  targetBody: "Earth" | "Moon" | "Mars" | string;
  name: string;
  surfaceGravityMps2: number;
  gravityEarthFraction: number;
  atmosphericPressureKpa: number;
  atmosphereComposition: string;
  surfaceTempMinC: number;
  surfaceTempMaxC: number;
  radiationDoseRateMicroSvYr: number;
  dustCharacteristics: string;
  solarIrradianceWm2: number;
  dayLengthHours: number;
  commDelayMinSeconds: number;
  commDelayMaxSeconds: number;
}

export interface RoverTelemetry {
  roverName: string;
  batteryPercent: number;
  powerDrawWatts: number;
  positionX: number;
  positionY: number;
  positionZ: number;
  headingDegrees: number;
  speedMps: number;
  distanceTraveledMeters: number;
  commSignalPercent: number;
  commDelaySeconds: number;
  mastCameraPitch: number;
  mastCameraYaw: number;
  roboticArmExtended: boolean;
  obstacleAhead: boolean;
  terrainSlopeWarning: string;
  subsystemWarnings: string[];
  // Convenience aliases for 3D simulation
  x?: number;
  z?: number;
  headingDeg?: number;
  batteryPct?: number;
  distanceTraversedMeters?: number;
  commDelaySec?: number;
}

export interface ScientificSample {
  sampleId: string;
  sampleCode: string;
  targetName: string;
  rockType: string;
  targetBody: string;
  collectionMethod:
    | "SURFACE_SCOOP"
    | "PERCUSSIVE_CORE_DRILL"
    | "ROBOTIC_ARM_GRASP"
    | string;
  massGrams: number;
  contaminationProtocolStatus: string;
  scientificSignificance: string;
  collectedAtUtc: string;
  // Convenience aliases for 3D rendering
  isCollected?: boolean;
  locationCoords?: [number, number];
  sampleName?: string;
  depthCm?: number;
  contaminationCheckPass?: boolean;
}

export interface ScientificObservation {
  observationId: string;
  targetFeature: string;
  locationCoordinates: string;
  geologicalClassification: string;
  notes: string;
  timestampUtc: string;
}

export interface LandingSite {
  siteId: string;
  targetBody: string;
  siteName: string;
  coordinates: string;
  slopeDegrees: number;
  rockAbundanceIndex: string;
  solarIlluminationPercent: number;
  commDirectToEarthHoursPerSol: number;
  scientificMeritScore: number;
  safetyRatingScore: number;
  geologicalDescription: string;
  isRecommended: boolean;
}

export interface PlanetaryMission {
  missionId: string;
  missionCode: string;
  title: string;
  targetBody: "Moon" | "Mars" | string;
  landingSiteName: string;
  briefing: string;
  estimatedDurationMinutes: number;
  objectives: string[];
  roverTelemetry: RoverTelemetry;
  collectedSamples: ScientificSample[];
  observations: ScientificObservation[];
  candidateLandingSites: LandingSite[];
  // Convenience aliases for simulator state
  telemetry?: RoverTelemetry;
  samples?: ScientificSample[];
  status?: string;
  difficulty?: string;
  description?: string;
}

export interface RoverActionRequest {
  actionType:
    | "DRIVE"
    | "STEER"
    | "TURN"
    | "PAN_CAMERA"
    | "EXTEND_ARM"
    | "STOW_ARM"
    | "SCAN_TERRAIN"
    | "FIRE_LIBS_LASER"
    | string;
  moveDistanceMeters?: number;
  turnDegrees?: number;
  cameraPitch?: number;
  cameraYaw?: number;
  targetObjectId?: string;
  parameters?: Record<string, string>;
}

export interface RoverActionResponse {
  success: boolean;
  feedbackMessage: string;
  telemetry: RoverTelemetry;
  batteryConsumedPercent: number;
  latencyBufferSeconds: number;
  simDelaySec: number;
  completedObjectives: string[];
  targetReached: boolean;
  missionFailed: boolean;
  failureReason?: string | null;
}

export interface SampleActionRequest {
  targetId: string;
  toolType:
    | "SURFACE_SCOOP"
    | "PERCUSSIVE_CORE_DRILL"
    | "ROBOTIC_ARM_GRASP"
    | string;
  containerId?: string;
  applyHermeticSeal: boolean;
  verifyContaminationBarrier: boolean;
}

export interface SampleActionResponse {
  success: boolean;
  feedbackMessage: string;
  collectedSample?: ScientificSample;
  currentSampleCount: number;
  maxSampleCapacity: number;
  completedObjectives: string[];
}

export interface LandingSiteEvaluateRequest {
  selectedSiteId: string;
  userEvaluatedScientificScore: number;
  userEvaluatedSafetyScore: number;
  justificationRationale: string;
}

export interface LandingSiteEvaluateResponse {
  success: boolean;
  feedbackMessage: string;
  evaluatedSite: LandingSite;
  evaluationScore: number;
  isApprovedForLanding: boolean;
  flightDirectorAssessment: string;
  completedObjectives: string[];
}

export interface PlanetaryMissionCompleteRequest {
  targetBody: string;
  completedObjectives: string[];
  collectedSampleIds: string[];
  finalScienceReportSummary: string;
}

export interface PlanetaryMissionCompleteResponse {
  score: number;
  isPassed: boolean;
  certificationTitle: string;
  elapsedSeconds: number;
  scientificYieldScore: number;
  roverHealthScore: number;
  samplesCollectedCount: number;
  completedObjectives: string[];
  keyDiscoveries: string[];
  scientificRecommendations: string[];
  flightDirectorDebrief: string;
  // Convenience aliases for debrief dialog
  passed?: boolean;
  debriefNotes?: string;
  flightDirectorComments?: string;
  completedAt?: string;
  missionId?: string;
}

// ==========================================
// MODULE 06: MISSION PLANNING & OPERATIONS
// ==========================================

export interface MissionObjective {
  objectiveId: string;
  title: string;
  category: "PRIMARY" | "SECONDARY" | "OPPORTUNISTIC" | string;
  description: string;
  successCriterion: string;
  isMandatory: boolean;
  isAchieved: boolean;
  weightPercent: number;
}

export interface MissionConstraint {
  constraintId: string;
  type: "TECHNICAL" | "RESOURCE" | "SAFETY" | "ENVIRONMENTAL" | string;
  description: string;
  limitValue: string;
  isHardConstraint: boolean;
}

export interface MissionTimelineTask {
  taskId: string;
  phase:
    | "PRE_LAUNCH"
    | "LAUNCH_TRANSIT"
    | "ORBITAL_INSERTION"
    | "SURFACE_OPS"
    | "RETURN_TRANSIT"
    | string;
  title: string;
  startMinute: number;
  durationMinutes: number;
  dependsOnTaskIds: string[];
  assignedCrewRole:
    | "COMMANDER"
    | "PILOT"
    | "SCIENCE_SPECIALIST"
    | "FLIGHT_ENGINEER"
    | string;
  hasConflict?: boolean;
  conflictDescription?: string;
  status: "PENDING" | "ACTIVE" | "COMPLETED" | "DELAYED" | string;
}

export interface CrewMemberProfile {
  crewId: string;
  name: string;
  role:
    | "COMMANDER"
    | "PILOT"
    | "SCIENCE_SPECIALIST"
    | "FLIGHT_ENGINEER"
    | string;
  specialization: string;
  maxWorkloadHoursPerSol: number;
  assignedWorkloadHours: number;
  backupCrewId: string;
  backupCrewName: string;
  certifications: string[];
  healthStatus: string;
}

export interface ResourceAllocation {
  resourceType:
    | "OXYGEN"
    | "WATER"
    | "FOOD_RATIONS"
    | "BATTERY_ENERGY_KWH"
    | "PROPULSION_DELTA_V"
    | string;
  unit: string;
  totalAvailable: number;
  plannedAllocation: number;
  emergencyReserve: number;
  estimatedConsumptionRatePerHour: number;
  minRequiredReservePercent: number;
  isReserveViolated?: boolean;
}

export interface MissionRisk {
  riskId: string;
  title: string;
  category:
    | "TECHNICAL"
    | "ENVIRONMENTAL"
    | "HUMAN_HEALTH"
    | "RESOURCE"
    | string;
  likelihood: number; // 1 to 5
  consequence: number; // 1 to 5
  riskScore: number; // 1 to 25
  priority: "CRITICAL" | "MODERATE" | "LOW" | string;
  mitigationStrategy: string;
  contingencyPlan: string;
  hasMitigationPlan?: boolean;
  status: "IDENTIFIED" | "MITIGATED" | "ACCEPTED" | "CLOSED" | string;
}

export interface MissionCommsMessage {
  messageId: string;
  sender:
    | "FLIGHT_DIRECTOR"
    | "CAPCOM"
    | "COMMANDER"
    | "SCIENCE_SPECIALIST"
    | string;
  recipient: string;
  priority: "ROUTINE" | "PRIORITY" | "EMERGENCY" | string;
  subject: string;
  messageText: string;
  simulatedDelaySeconds: number;
  sentAtUtc: string;
  isReadBackConfirmed: boolean;
}

export interface MissionPlan {
  planId: string;
  missionCode: string;
  title: string;
  targetDestination: "Moon" | "Mars" | string;
  briefingSummary: string;
  status:
    | "DRAFT"
    | "VALIDATED"
    | "APPROVED_FOR_FLIGHT"
    | "ACTIVE"
    | "COMPLETED"
    | string;
  readinessScore: number;
  objectives: MissionObjective[];
  constraints: MissionConstraint[];
  timelineTasks: MissionTimelineTask[];
  crewAssignments: CrewMemberProfile[];
  resourceAllocations: ResourceAllocation[];
  riskRegister: MissionRisk[];
  commsLog: MissionCommsMessage[];
}

export interface ValidatePlanRequest {
  planId: string;
  objectives: MissionObjective[];
  timelineTasks: MissionTimelineTask[];
  crewAssignments: CrewMemberProfile[];
  resourceAllocations: ResourceAllocation[];
  riskRegister: MissionRisk[];
}

export interface ValidatePlanResponse {
  isFlightReady: boolean;
  readinessScore: number;
  validationErrors: string[];
  validationWarnings: string[];
  approvedElements: string[];
  flightDirectorRemarks: string;
}

export interface MissionControlTelemetry {
  missionId: string;
  targetBody: "Moon" | "Mars" | string;
  missionPhase: string;
  metHours: number;
  cabinPressureKpa: number;
  cabinO2Percent: number;
  powerDrawKilowatts: number;
  batteryReservePercent: number;
  waterRemainingLiters: number;
  deltaVRemainingMps: number;
  commsLinkStatus: string;
  commsLatencySeconds: number;
  anomalyAlert: string;
  goNoGoStatus: string;
}

export interface MissionControlActionRequest {
  actionType:
    | "GO_POLL"
    | "RESOLVE_ANOMALY"
    | "REALLOCATE_RESOURCE"
    | "DISPATCH_COMM"
    | "ADVANCE_PHASE"
    | string;
  parameter?: string;
  decisionRationale: string;
}

export interface MissionControlActionResponse {
  success: boolean;
  feedbackMessage: string;
  telemetry: MissionControlTelemetry;
  completedSteps: string[];
  isMissionConcluded: boolean;
}

export interface MissionControlCompleteRequest {
  missionId: string;
  flightLogSummary: string;
  completedObjectives: string[];
  anomaliesResolved: number;
}

export interface MissionControlCompleteResponse {
  overallScore: number;
  isPassed: boolean;
  certificationTitle: string;
  operationalDisciplineScore: number;
  timelineAccuracyScore: number;
  resourceConservationScore: number;
  riskMitigationScore: number;
  flightDirectorDebrief: string;
  commendations: string[];
  improvementRecommendations: string[];
  certifiedAtUtc: string;
}

// ==========================================
// MODULE 07: SPACE SCIENCE & RESEARCH
// ==========================================

export interface ExperimentVariable {
  variableId: string;
  name: string;
  type: "INDEPENDENT" | "DEPENDENT" | "CONTROLLED" | string;
  value: string;
  unit: string;
  description: string;
}

export interface ExperimentCondition {
  gravityG: number;
  temperatureC: number;
  durationHours: number;
  radiationMsvPerDay: number;
  atmosphereType: string;
  lightingRegime?: string;
}

export interface ScientificMeasurement {
  measurementId: string;
  stepIndex: number;
  timestampHours: number;
  parameterName: string;
  value: number;
  unit: string;
  conditionLabel: string;
  isAnomaly: boolean;
}

export interface ExperimentObservation {
  observationId: string;
  timestampHours: number;
  category:
    | "MORPHOLOGY"
    | "KINETICS"
    | "CELLULAR"
    | "DEFECT"
    | "SPECTRAL"
    | string;
  description: string;
  significance: string;
}

export interface StatisticalSummary {
  parameterName: string;
  mean: number;
  stdDev: number;
  min: number;
  max: number;
  trend: string;
  anomalyCount: number;
  differenceFromGroundPercent: number;
}

export interface ScientificExperiment {
  experimentId: string;
  title: string;
  type:
    | "FLUID_PHYSICS"
    | "CRYSTAL_GROWTH"
    | "PLANT_BIOLOGY"
    | "MICROBIAL_BEHAVIOR"
    | "PLANETARY_SAMPLE"
    | string;
  researchQuestion: string;
  hypothesis: string;
  variables: ExperimentVariable[];
  conditions: ExperimentCondition;
  equipment: string[];
  status: "CONFIGURED" | "RUNNING" | "COMPLETED" | "FAILED" | string;
  runProgressPercent: number;
  measurements: ScientificMeasurement[];
  observations: ExperimentObservation[];
  resultsSummary: string;
  statisticalSummaries: StatisticalSummary[];
}

export interface RunExperimentRequest {
  experimentId: string;
  type: string;
  researchQuestion: string;
  hypothesis: string;
  variables: ExperimentVariable[];
  conditions: ExperimentCondition;
  equipment: string[];
}

export interface RunExperimentResponse {
  experimentId: string;
  success: boolean;
  status: string;
  measurements: ScientificMeasurement[];
  observations: ExperimentObservation[];
  statisticalSummaries: StatisticalSummary[];
  resultsSummary: string;
  hypothesisSupported: boolean;
  scientificSignificance: string;
  validationNotes: string[];
}

export interface ScientificDataPoint {
  x: number;
  y: number;
  label: string;
  isAnomaly?: boolean;
}

export interface ScientificDataset {
  datasetId: string;
  title: string;
  category: string;
  targetEnvironment: string;
  description: string;
  xAxisLabel: string;
  yAxisLabel: string;
  groundControlData: ScientificDataPoint[];
  spaceflightData: ScientificDataPoint[];
  statistics: StatisticalSummary[];
}

export interface ResearchReference {
  citationId: string;
  authors: string;
  year: number;
  title: string;
  journalOrSource: string;
  doiOrUrl: string;
}

export interface ResearchReportSection {
  sectionId: string;
  sectionKey:
    | "TITLE"
    | "OBJECTIVE"
    | "BACKGROUND"
    | "HYPOTHESIS"
    | "METHODOLOGY"
    | "CONDITIONS"
    | "DATA"
    | "RESULTS"
    | "DISCUSSION"
    | "LIMITATIONS"
    | "CONCLUSION"
    | "REFERENCES"
    | string;
  title: string;
  content: string;
  wordCount?: number;
  isComplete?: boolean;
}

export interface ResearchReport {
  reportId: string;
  title: string;
  experimentId: string;
  authorLearnerId: string;
  createdAtUtc: string;
  sections: ResearchReportSection[];
  references: ResearchReference[];
  isSubmitted: boolean;
  score: number;
  rubricFeedback: string[];
}

export interface SubmitReportRequest {
  reportId: string;
  title: string;
  experimentId: string;
  learnerId: string;
  sections: ResearchReportSection[];
  references: ResearchReference[];
}

export interface SubmitReportResponse {
  reportId: string;
  isApproved: boolean;
  score: number;
  percentage: number;
  sectionScores: Record<string, number>;
  evaluationRubric: string[];
  strengths: string[];
  suggestedImprovements: string[];
}

export interface SpaceScienceTemplates {
  preconfiguredExperiments: ScientificExperiment[];
  availableDatasets: ScientificDataset[];
  defaultReportTemplate: ResearchReport;
}

// ==========================================
// MODULE 08: LEADERSHIP & CREW RESOURCE MANAGEMENT
// ==========================================

export interface CrmCrewMember {
  crewId: string;
  name: string;
  role:
    | "COMMANDER"
    | "PILOT"
    | "MISSION_SPECIALIST"
    | "FLIGHT_ENGINEER"
    | string;
  callSign: string;
  specialization: string;
  workloadHoursToday: number;
  maxWorkloadHours: number;
  fatigueScore: number; // 0 (Well rested) to 100 (Critically fatigued)
  stressLevel: number; // 0 to 100
  moraleScore: number; // 0 to 100
  status: "ON_DUTY" | "SCHEDULED_REST" | "SLEEP_CYCLE" | "OVERLOADED" | string;
  currentTaskIds: string[];
  skillBadges: string[];
}

export interface CrmTask {
  taskId: string;
  title: string;
  description: string;
  phase: string;
  requiredRole: string;
  estimatedMinutes: number;
  priority: "CRITICAL" | "HIGH" | "MEDIUM" | "ROUTINE" | string;
  assignedCrewId?: string | null;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "BLOCKED" | string;
  dependsOnTaskId?: string | null;
  requiresCrossCheck: boolean;
  crossCheckCompleted: boolean;
}

export interface CrmCommunicationLog {
  logId: string;
  timestampMetHours: number;
  senderRole: string;
  recipientRole: string;
  messageText: string;
  channel: "INTERNAL_INTERCOM" | "SPACE_TO_GROUND" | "PRIVATE_MEDICAL" | string;
  readBackConfirmed: boolean;
  communicationQuality:
    | "CLEAR_CONCISE"
    | "AMBIGUOUS"
    | "OVERLOADED"
    | "INCOMPLETE"
    | string;
}

export interface CrmDecisionOption {
  optionId: string;
  title: string;
  description: string;
  riskLevel: "LOW" | "MODERATE" | "HIGH" | "CRITICAL" | string;
  timeRequiredMinutes: number;
  safetyImpactScore: number;
  teamworkImpactScore: number;
  consequenceOutcome: string;
  operationalRationale: string;
}

export interface CrmLeadershipScenario {
  scenarioId: string;
  title: string;
  situationContext: string;
  subsystemAffected: string;
  urgencyLevel: "TIME_CRITICAL" | "EXPEDIENT" | "ROUTINE" | string;
  availableOptions: CrmDecisionOption[];
  recommendedOptionId: string;
  commanderGuidanceNote: string;
}

export interface CrmDialogueChoice {
  choiceId: string;
  dialogueText: string;
  approachType:
    | "COLLABORATIVE"
    | "COMPROMISING"
    | "ASSERTIVE_CONSTRUCTIVE"
    | "AGGRESSIVE"
    | "AVOIDANT"
    | string;
  deescalationPoints: number;
  feedback: string;
  nextDialogueState: string;
}

export interface CrmConflictScenario {
  conflictId: string;
  title: string;
  initiatingCrewName: string;
  initiatingCrewRole: string;
  targetCrewName: string;
  targetCrewRole: string;
  underlyingRootCause: string;
  scenarioDialogue: string;
  choices: CrmDialogueChoice[];
  isResolved: boolean;
  resolutionSummary: string;
}

export interface CrmSituationalTelemetry {
  subsystemName: string;
  parameterName: string;
  value: number;
  unit: string;
  normalMin: number;
  normalMax: number;
  trend: "STABLE" | "DROPPING_FAST" | "INCREASING" | "OSCILLATING" | string;
  isAlertTriggered: boolean;
  severity: "NOMINAL" | "ADVISORY" | "CAUTION" | "WARNING" | string;
}

export interface CrmMissionDebrief {
  debriefId: string;
  scenarioCode: string;
  missionName: string;
  overallScore: number;
  percentage: number;
  isPassed: boolean;
  teamCoordinationScore: number;
  leadershipUnderPressureScore: number;
  situationalAwarenessScore: number;
  fatigueManagementScore: number;
  conflictResolutionScore: number;
  decisionMakingScore: number;
  keyStrengths: string[];
  lessonsLearned: string[];
  recommendedActionItems: string[];
  flightDirectorSummary: string;
}

export interface ExecuteCrmActionRequest {
  scenarioId: string;
  actionType:
    | "ASSIGN_TASK"
    | "MAKE_DECISION"
    | "RESOLVE_CONFLICT"
    | "ADJUST_REST_SCHEDULE"
    | "VERIFY_CROSSCHECK"
    | string;
  targetId?: string | null;
  parameterValue?: string | null;
  decisionRationale?: string;
}

export interface ExecuteCrmActionResponse {
  success: boolean;
  feedbackMessage: string;
  crew: CrmCrewMember[];
  tasks: CrmTask[];
  scoreDelta: number;
  currentCumulativeScore: number;
  operationalNotes: string[];
  isMissionConcluded: boolean;
  finalDebrief?: CrmMissionDebrief | null;
}

export interface CrmTrainingCenterState {
  activeScenarioCode: string;
  missionTitle: string;
  targetBody: string;
  missionElapsedTimeHours: number;
  crewRoster: CrmCrewMember[];
  activeTasks: CrmTask[];
  communicationFeed: CrmCommunicationLog[];
  situationalTelemetry: CrmSituationalTelemetry[];
  activeLeadershipEvents: CrmLeadershipScenario[];
  activeConflicts: CrmConflictScenario[];
  latestDebrief?: CrmMissionDebrief | null;
}
