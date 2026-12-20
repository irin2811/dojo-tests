import type { Locator, Page } from '@playwright/test';

export type LessonTab = 'Конспект' | 'Відео' | 'ДЗ' | 'Вправи';

export class LessonPageLocators {
  readonly chapterNav: Locator;
  readonly tabPanel: Locator;
  readonly videoLink: Locator;
  readonly markAsReadButton: Locator;
  readonly unmarkAsReadButton: Locator;
  readonly readMark: Locator;

  constructor(readonly page: Page) {
    this.chapterNav = this.page
      .locator('aside')
      .filter({ has: this.page.getByRole('heading', { name: 'Розділи' }) });
    this.tabPanel = this.page.getByRole('tabpanel');
    this.videoLink = this.tabPanel.getByRole('link', {
      name: 'Відкрити відео →',
    });
    this.markAsReadButton = this.page.getByRole('button', {
      name: 'Позначити як прочитане',
    });
    this.unmarkAsReadButton = this.page.getByRole('button', {
      name: 'Скасувати позначку прочитання',
    });
    this.readMark = this.page.getByText('✓ Конспект прочитано');
  }

  chapterLink(title: string): Locator {
    return this.chapterNav.getByRole('link', { name: title });
  }

  chapterHeading(title: string): Locator {
    return this.page.getByRole('heading', { level: 1, name: title });
  }

  tab(name: LessonTab): Locator {
    return this.page.getByRole('tab', { name });
  }

  exerciseHeading(title: string): Locator {
    return this.tabPanel.getByRole('heading', { name: title });
  }
}
