export interface SpaceWeatherEvent {
  eventId: string;
  eventType: "CME" | "FLR" | "SEP" | "GST" | "IPS" | string;
  sourceLocation: string;
  intensity: string;
  speedKmPerSec: number;
  alertSeverity:
    | "NOMINAL"
    | "ADVISORY"
    | "CAUTION"
    | "WARNING"
    | "CRITICAL"
    | string;
  observedTimeUtc: string;
  estimatedEarthImpact: string;
  operationalMitigation: string;
}

export interface RadLabDosimetry {
  measurementId: string;
  spacecraft: string;
  moduleName: string;
  detectorName: string;
  absorbedDoseRateMicroGyPerDay: number;
  doseEquivalentRateMicroSvPerDay: number;
  particleFluxPerCm2Sec: number;
  isSouthAtlanticAnomaly: boolean;
  shieldingDepthGramsCm2: string;
  timestampUtc: string;
}

export interface MarsRoverPhoto {
  photoId: string;
  roverName: string;
  sol: number;
  cameraName: string;
  earthDate: string;
  imageUrl: string;
  geologicalTarget: string;
  instrumentDescription: string;
}

export interface MarsTrekSite {
  siteId: string;
  name: string;
  latitude: number;
  longitude: number;
  elevationMeters: number;
  basemapLayer: string;
  geologicalSignificance: string;
  elevationProfileUrl: string;
}

export interface CsaPracticalTrainingState {
  sessionId: string;
  centrifugeGForce: number;
  agsmPacingStatus:
    | "NOMINAL"
    | "STRAINING"
    | "WARNING_GREYOUT"
    | "GLOC_OCCURRED"
    | string;
  roboticsArmJoint1AngleDeg: number;
  roboticsArmJoint2AngleDeg: number;
  canadarmGrappleLocked: boolean;
  vestibularDisorientationIndex: number;
  hydroponicNutrientFlowLPerMin: number;
  ledRedBlueRatio: number;
  completedDrillsCount: number;
  overallReadinessScore: number;
}

export interface SubmitPracticalTrainingRequest {
  stationType: "CENTRIFUGE" | "ROBOTICS" | "VESTIBULAR" | "BIO_FOOD" | string;
  gLoadApplied: number;
  agsmEngaged: boolean;
  armAlignmentDeviationMm: number;
  ledFarRedRatio: number;
  strainingCadenceSeconds: number;
}

export interface SubmitPracticalTrainingResponse {
  isSuccess: boolean;
  score: number;
  physiologicalOutcome: string;
  feedback: string;
  certificationBadgesAwarded: string[];
}
