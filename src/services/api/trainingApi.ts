import { apiClient } from "./apiClient";
import type {
  Course,
  TrainingModule,
  LessonSummary,
  LessonDetail,
  AssessmentQuestion,
  SubmitQuizResponse,
  LearnerProgress,
  LearnerActivity,
  PracticalExercise,
  SubmitExerciseRequest,
  SubmitExerciseResponse,
} from "../../types/training";

export const trainingApi = {
  // Course endpoints
  async getCourses(): Promise<Course[]> {
    const response = await apiClient.get<Course[]>("/courses");
    return response.data;
  },

  async getCourseById(courseId: string): Promise<Course> {
    const response = await apiClient.get<Course>(`/courses/${courseId}`);
    return response.data;
  },

  // Module endpoints
  async getModules(): Promise<TrainingModule[]> {
    const response = await apiClient.get<TrainingModule[]>("/training/modules");
    return response.data;
  },

  async getModuleById(moduleId: string): Promise<TrainingModule> {
    const response = await apiClient.get<TrainingModule>(
      `/training/modules/${moduleId}`,
    );
    return response.data;
  },

  async getModuleLessons(moduleId: string): Promise<LessonSummary[]> {
    const response = await apiClient.get<LessonSummary[]>(
      `/training/modules/${moduleId}/lessons`,
    );
    return response.data;
  },

  // Lesson endpoints
  async getLessonById(lessonId: string): Promise<LessonDetail> {
    const response = await apiClient.get<LessonDetail>(`/lessons/${lessonId}`);
    return response.data;
  },

  async getLessonQuiz(lessonId: string): Promise<AssessmentQuestion[]> {
    const response = await apiClient.get<AssessmentQuestion[]>(
      `/lessons/${lessonId}/quiz`,
    );
    return response.data;
  },

  async startLesson(lessonId: string): Promise<LessonSummary> {
    const response = await apiClient.post<LessonSummary>(
      `/lessons/${lessonId}/start`,
    );
    return response.data;
  },

  async completeLesson(lessonId: string): Promise<LessonSummary> {
    const response = await apiClient.post<LessonSummary>(
      `/lessons/${lessonId}/complete`,
    );
    return response.data;
  },

  async submitQuiz(
    lessonId: string,
    answers: Record<string, number>,
  ): Promise<SubmitQuizResponse> {
    const response = await apiClient.post<SubmitQuizResponse>(
      `/lessons/${lessonId}/quiz/submit`,
      {
        answers,
      },
    );
    return response.data;
  },

  // Practical Exercise endpoints
  async getPracticalExercises(moduleId?: string): Promise<PracticalExercise[]> {
    const url = moduleId
      ? `/practical-exercises?moduleId=${moduleId}`
      : "/practical-exercises";
    const response = await apiClient.get<PracticalExercise[]>(url);
    return response.data;
  },

  async getPracticalExerciseById(
    exerciseId: string,
  ): Promise<PracticalExercise> {
    const response = await apiClient.get<PracticalExercise>(
      `/practical-exercises/${exerciseId}`,
    );
    return response.data;
  },

  async startPracticalExercise(exerciseId: string): Promise<PracticalExercise> {
    const response = await apiClient.post<PracticalExercise>(
      `/practical-exercises/${exerciseId}/start`,
    );
    return response.data;
  },

  async submitPracticalExercise(
    exerciseId: string,
    request: SubmitExerciseRequest,
  ): Promise<SubmitExerciseResponse> {
    const response = await apiClient.post<SubmitExerciseResponse>(
      `/practical-exercises/${exerciseId}/submit`,
      request,
    );
    return response.data;
  },

  // Learner & Progress endpoints
  async getLearnerProgress(): Promise<LearnerProgress> {
    const response = await apiClient.get<LearnerProgress>(
      "/students/me/progress",
    );
    return response.data;
  },

  async getLearnerActivity(): Promise<LearnerActivity[]> {
    const response = await apiClient.get<LearnerActivity[]>(
      "/students/me/activity",
    );
    return response.data;
  },

  // System Health
  async checkDatabaseHealth(): Promise<{
    status: string;
    database: string;
    provider?: string;
  }> {
    const response = await apiClient.get<{
      status: string;
      database: string;
      provider?: string;
    }>("/health/database");
    return response.data;
  },
};
