import type { Page } from '@playwright/test';
import { AdminChapterPageLocators } from './AdminChapterPageLocators';

export type ChapterMaterials = {
  notes: string;
  videoUrl: string;
  homework: string;
};

export class AdminChapterPage {
  readonly page: Page;
  readonly locators: AdminChapterPageLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = new AdminChapterPageLocators(page);
  }

  /** API-шлях поточного розділу, напр. /api/courses/:courseId/chapters/:chapterId */
  get apiPath(): string {
    return new URL(this.page.url()).pathname.replace(/^\/admin/, '/api');
  }

  async addExercise(title: string, prompt: string) {
    await this.locators.newExerciseToggle.click();
    await this.locators.exerciseTitleInput.fill(title);
    await this.locators.exercisePromptInput.fill(prompt);
    await this.locators.addExerciseButton.click();
  }

  async fillMaterials({ notes, videoUrl, homework }: ChapterMaterials) {
    await this.locators.notesInput.fill(notes);
    await this.locators.videoUrlInput.fill(videoUrl);
    await this.locators.homeworkInput.fill(homework);
  }

  async publishAndSave() {
    await this.locators.publishedCheckbox.check();
    await this.locators.saveChapterButton.click();
  }
}
