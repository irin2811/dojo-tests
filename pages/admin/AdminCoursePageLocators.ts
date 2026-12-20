import type { Locator, Page } from '@playwright/test';

export class AdminCoursePageLocators {
  readonly manageCoursesLink: Locator;
  readonly newChapterToggle: Locator;
  readonly chapterTitleInput: Locator;
  readonly createChapterButton: Locator;

  constructor(readonly page: Page) {
    this.manageCoursesLink = this.page
      .getByRole('navigation', { name: 'Головна навігація' })
      .getByRole('link', { name: 'Керування курсами' });
    this.newChapterToggle = this.page.getByText('Новий розділ', {
      exact: true,
    });
    this.chapterTitleInput = this.page.getByLabel('Назва розділу');
    this.createChapterButton = this.page.getByRole('button', {
      name: 'Створити розділ',
    });
  }

  courseLink(title: string): Locator {
    return this.page.getByRole('link', { name: title, exact: true });
  }
}
