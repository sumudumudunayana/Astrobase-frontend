import { apiClient } from "./apiClient";
import type {
  SpaceScienceTemplates,
  ScientificExperiment,
  RunExperimentRequest,
  RunExperimentResponse,
  ScientificDataset,
  SubmitReportRequest,
  SubmitReportResponse,
} from "../../types/training";

export const spaceScienceApi = {
  /**
   * Get all laboratory templates (preconfigured experiments, datasets, default report template)
   */
  async getTemplates(): Promise<SpaceScienceTemplates> {
    const response = await apiClient.get<SpaceScienceTemplates>(
      "/space-science/templates",
    );
    return response.data;
  },

  /**
   * Get specific experiment template by type (CRYSTAL_GROWTH, FLUID_PHYSICS, PLANT_BIOLOGY, MICROBIAL_BEHAVIOR, PLANETARY_SAMPLE)
   */
  async getExperimentTemplate(type: string): Promise<ScientificExperiment> {
    const response = await apiClient.get<ScientificExperiment>(
      `/space-science/experiments/${encodeURIComponent(type)}`,
    );
    return response.data;
  },

  /**
   * Authoritative simulation execution and data generation
   */
  async runExperiment(
    request: RunExperimentRequest,
  ): Promise<RunExperimentResponse> {
    const response = await apiClient.post<RunExperimentResponse>(
      "/space-science/experiments/run",
      request,
    );
    return response.data;
  },

  /**
   * Retrieve scientific dataset by ID
   */
  async getDataset(datasetId: string): Promise<ScientificDataset> {
    const response = await apiClient.get<ScientificDataset>(
      `/space-science/datasets/${encodeURIComponent(datasetId)}`,
    );
    return response.data;
  },

  /**
   * Submit scientific research report for authoritative evaluation and scoring
   */
  async submitReport(
    request: SubmitReportRequest,
  ): Promise<SubmitReportResponse> {
    const response = await apiClient.post<SubmitReportResponse>(
      "/space-science/reports/submit",
      request,
    );
    return response.data;
  },
};
