import type { Locator, Page } from '@playwright/test';

export class CoursePageLocators {
  readonly enrollButton: Locator;
  readonly startLearningLink: Locator;

  constructor(readonly page: Page) {
    this.enrollButton = this.page.getByRole('button', {
      name: 'Записатися на курс',
    });
    this.startLearningLink = this.page.getByRole('link', {
      name: 'Перейти до навчання',
    });
  }

  courseLink(title: string): Locator {
    return this.page.getByRole('link', { name: title, exact: true });
  }
}
