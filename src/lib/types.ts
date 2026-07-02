export type UserRole = "farmer" | "agronomist" | "farm_manager" | "organization_admin" | "admin";

export type FarmStatus = "active" | "harvested" | "fallow" | "attention";
export type RecommendationPriority = "low" | "medium" | "high" | "critical";
export type RecommendationCategory =
  | "irrigation"
  | "fertilizer"
  | "crop_health"
  | "pest_disease"
  | "harvest"
  | "soil"
  | "field_maintenance"
  | "risk_alert";

export type Coordinate = [number, number];

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  country: string;
}

export interface Farm {
  id: string;
  ownerId: string;
  name: string;
  crop: string;
  locationText: string;
  plantingDate: string;
  status: FarmStatus;
  areaHectares: number;
  centroid: Coordinate;
  latestHealthScore: number;
  latestNdvi: number;
  waterRisk: "low" | "moderate" | "high";
  postHarvestRisk: "low" | "moderate" | "high";
}

export interface Boundary {
  id: string;
  farmId: string;
  geojson: GeoJSON.Feature<GeoJSON.Polygon>;
  areaHectares: number;
  centroid: Coordinate;
  validationStatus: "valid" | "needs_review" | "invalid";
  lastEditorId: string;
}

export interface SatelliteImage {
  id: string;
  farmId: string;
  acquisitionDate: string;
  cloudCover: number;
  source: "Copernicus Sentinel-2" | "Mock Sentinel-2";
  layerUrl: string;
  status: "available" | "cloud_flagged" | "processing";
}

export interface NdviResult {
  id: string;
  farmId: string;
  satelliteImageId: string;
  acquisitionDate: string;
  mean: number;
  min: number;
  max: number;
  stressedAreaPct: number;
  healthyAreaPct: number;
  layerUrl: string;
  status: "complete" | "processing" | "failed";
}

export interface Sensor {
  id: string;
  farmId: string;
  name: string;
  type: string;
  coordinate: Coordinate;
  batteryPct: number;
  connectivity: "online" | "offline" | "weak";
}

export interface SensorReading {
  id: string;
  sensorId: string;
  farmId: string;
  readingType: string;
  value: number;
  unit: string;
  timestamp: string;
  batteryPct: number;
  connectivity: "online" | "offline" | "weak";
  stale: boolean;
}

export interface AiRecommendation {
  id: string;
  farmId: string;
  category: RecommendationCategory;
  priority: RecommendationPriority;
  confidence: number;
  explanation: string;
  suggestedAction: string;
  evidenceSources: string[];
  state: "new" | "accepted" | "completed" | "dismissed";
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  farmId?: string;
  title: string;
  body: string;
  severity: RecommendationPriority;
  read: boolean;
  createdAt: string;
}

export interface ReportSummary {
  id: string;
  farmId: string;
  type: "farm_summary" | "ndvi" | "sensor" | "recommendation";
  title: string;
  generatedAt: string;
}
