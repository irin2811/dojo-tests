import type { Page } from '@playwright/test';
import { LessonPageLocators, type LessonTab } from './LessonPageLocators';

export class LessonPage {
  readonly page: Page;
  readonly locators: LessonPageLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = new LessonPageLocators(page);
  }

  async openChapter(title: string) {
    await this.locators.chapterLink(title).click();
  }

  async openTab(name: LessonTab) {
    await this.locators.tab(name).click();
  }

  async markNotesAsRead() {
    await this.openTab('Конспект');
    await this.locators.markAsReadButton.click();
  }
}
