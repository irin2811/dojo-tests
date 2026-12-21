import { randomUUID } from 'node:crypto';
import { test, expect, BrowserContext, Page } from '@playwright/test';
import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
  STUDENT_EMAIL,
  STUDENT_PASSWORD,
  BASE_URL,
} from '../../env';
import { LoginPage } from '../../pages/login/LoginPage';
import { CoursePage } from '../../pages/course/CoursePage';
import { LessonPage } from '../../pages/lesson/LessonPage';
import { AdminCoursePage } from '../../pages/admin/AdminCoursePage';
import { AdminChapterPage } from '../../pages/admin/AdminChapterPage';

const COURSE_TITLE = 'Перші кроки в автоматизації';

test.describe('Course chapter interactions', () => {
  let adminContext: BrowserContext;
  let studentContext: BrowserContext;
  let adminPage: Page;
  let studentPage: Page;
  let coursePage: CoursePage;
  let lessonPage: LessonPage;
  let adminCoursePage: AdminCoursePage;
  let adminChapterPage: AdminChapterPage;
  let chapterApiPath: string | undefined;

  test.beforeEach(async ({ browser }) => {
    chapterApiPath = undefined;
    adminContext = await browser.newContext();
    studentContext = await browser.newContext();
    adminPage = await adminContext.newPage();
    studentPage = await studentContext.newPage();

    coursePage = new CoursePage(studentPage);
    lessonPage = new LessonPage(studentPage);
    adminCoursePage = new AdminCoursePage(adminPage);
    adminChapterPage = new AdminChapterPage(adminPage);

    await new LoginPage(studentPage).login(STUDENT_EMAIL, STUDENT_PASSWORD);
    await new LoginPage(adminPage).login(ADMIN_EMAIL, ADMIN_PASSWORD);
  });

  test.afterEach(async () => {
    if (chapterApiPath) {
      await adminContext.request.delete(chapterApiPath, {
        headers: { Origin: BASE_URL },
      });
    }
    await adminContext?.close();
    await studentContext?.close();
  });

  test('admin publishes a chapter, student opens it and marks notes as read', async ({}) => {
    const id = randomUUID().slice(0, 8);
    const chapter = {
      title: `Розділ ${id}`,
      notes: `Конспект розділу ${id}`,
      videoUrl: `https://example.com/video-${id}`,
      homework: `Домашнє завдання ${id}`,
      exerciseTitle: `Вправа ${id}`,
      exercisePrompt: `Умова вправи ${id}`,
    };

    await test.step('Студент відкриває курс і переходить до навчання', async () => {
      await coursePage.gotoCatalog();
      await coursePage.openCourse(COURSE_TITLE);
      const { enrollButton, startLearningLink } = coursePage.locators;
      await enrollButton.or(startLearningLink).waitFor();
      if (await enrollButton.isVisible()) {
        await enrollButton.click();
      }
      await coursePage.startLearning();

      await expect(lessonPage.locators.chapterNav).toBeVisible();
    });

    await test.step('Адміністратор створює новий розділ', async () => {
      await adminCoursePage.openCourse(COURSE_TITLE);
      await adminCoursePage.createChapter(chapter.title);

      await expect(
        adminChapterPage.locators.heading(chapter.title),
      ).toBeVisible();
      chapterApiPath = adminChapterPage.apiPath;
    });

    await test.step('Адміністратор додає вправу, наповнює та публікує розділ', async () => {
      await adminChapterPage.addExercise(
        chapter.exerciseTitle,
        chapter.exercisePrompt,
      );
      await expect(adminChapterPage.locators.exerciseFormStatus).toHaveText(
        'Збережено',
      );

      await adminChapterPage.fillMaterials(chapter);
      await adminChapterPage.publishAndSave();
      await expect(adminChapterPage.locators.chapterFormStatus).toHaveText(
        'Збережено',
      );
    });

    await test.step('Студент бачить новий розділ і відкриває його', async () => {
      await studentPage.reload();

      await expect(
        lessonPage.locators.chapterLink(chapter.title),
      ).toBeVisible();
      await lessonPage.openChapter(chapter.title);

      await expect(
        lessonPage.locators.chapterHeading(chapter.title),
      ).toBeVisible();
    });

    await test.step('Студент переглядає всі вкладки розділу', async () => {
      const { tabPanel, videoLink } = lessonPage.locators;

      await lessonPage.openTab('Конспект');
      await expect(tabPanel).toContainText(chapter.notes);

      await lessonPage.openTab('Відео');
      await expect(videoLink).toHaveAttribute('href', chapter.videoUrl);

      await lessonPage.openTab('ДЗ');
      await expect(tabPanel).toContainText(chapter.homework);

      await lessonPage.openTab('Вправи');
      await expect(
        lessonPage.locators.exerciseHeading(chapter.exerciseTitle),
      ).toBeVisible();
    });

    await test.step('Студент позначає конспект прочитаним, позначка зберігається', async () => {
      const { readMark, unmarkAsReadButton } = lessonPage.locators;

      await lessonPage.markNotesAsRead();
      await expect(readMark).toBeVisible();

      await studentPage.reload();
      await expect(readMark).toBeVisible();
      await expect(unmarkAsReadButton).toBeVisible();
    });
  });
});
