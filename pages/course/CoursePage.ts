import type { Page } from '@playwright/test';
import { CoursePageLocators } from './CoursePageLocators';

export class CoursePage {
  readonly page: Page;
  readonly locators: CoursePageLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = new CoursePageLocators(page);
  }

  async gotoCatalog() {
    await this.page.goto('/courses');
  }

  async openCourse(title: string) {
    await this.locators.courseLink(title).click();
  }

  async startLearning() {
    const { enrollButton, startLearningLink } = this.locators;
    await enrollButton.or(startLearningLink).waitFor();
    if (await enrollButton.isVisible()) {
      await enrollButton.click();
    }
    await startLearningLink.click();
  }
}
