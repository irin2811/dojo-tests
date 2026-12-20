import type { Locator, Page } from '@playwright/test';

export class AdminChapterPageLocators {
  readonly chapterForm: Locator;
  readonly notesInput: Locator;
  readonly videoUrlInput: Locator;
  readonly homeworkInput: Locator;
  readonly publishedCheckbox: Locator;
  readonly saveChapterButton: Locator;
  readonly chapterFormStatus: Locator;

  readonly newExerciseToggle: Locator;
  readonly exerciseForm: Locator;
  readonly exerciseTitleInput: Locator;
  readonly exercisePromptInput: Locator;
  readonly addExerciseButton: Locator;
  readonly exerciseFormStatus: Locator;

  constructor(readonly page: Page) {
    this.saveChapterButton = this.page.getByRole('button', {
      name: 'Зберегти розділ',
    });
    this.chapterForm = this.page
      .locator('form')
      .filter({ has: this.saveChapterButton });
    this.notesInput = this.chapterForm.getByLabel('Конспект');
    this.videoUrlInput = this.chapterForm.getByLabel('Посилання на відео');
    this.homeworkInput = this.chapterForm.getByLabel('Домашнє завдання');
    this.publishedCheckbox = this.chapterForm.getByLabel('Опубліковано');
    this.chapterFormStatus = this.chapterForm.getByRole('status');

    this.newExerciseToggle = this.page.getByText('Нова вправа', {
      exact: true,
    });
    this.addExerciseButton = this.page.getByRole('button', {
      name: 'Додати вправу',
    });
    this.exerciseForm = this.page
      .locator('form')
      .filter({ has: this.addExerciseButton });
    this.exerciseTitleInput = this.exerciseForm.getByLabel('Назва вправи');
    this.exercisePromptInput = this.exerciseForm.getByLabel('Умова');
    this.exerciseFormStatus = this.exerciseForm.getByRole('status');
  }

  heading(title: string): Locator {
    return this.page.getByRole('heading', { level: 1, name: title });
  }
}
