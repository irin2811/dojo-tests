import type { Page } from '@playwright/test';
import { AdminCoursePageLocators } from './AdminCoursePageLocators';

export class AdminCoursePage {
  readonly page: Page;
  readonly locators: AdminCoursePageLocators;

  constructor(page: Page) {
    this.page = page;
    this.locators = new AdminCoursePageLocators(page);
  }

  async openCourse(title: string) {
    await this.locators.manageCoursesLink.click();
    await this.locators.courseLink(title).click();
  }

  async createChapter(title: string) {
    await this.locators.newChapterToggle.click();
    await this.locators.chapterTitleInput.fill(title);
    await this.locators.createChapterButton.click();
    await this.page.waitForURL('**/admin/courses/*/chapters/*');
  }
}
