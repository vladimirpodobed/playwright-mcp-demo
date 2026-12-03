import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Page Object for the Todo app (https://todo-app.tallinn-learning.ee).
 * Locator priority: getByRole / getByPlaceholder → getByTestId → CSS (only where no test id exists).
 */
export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly footer: Locator;
  readonly todoCount: Locator;
  readonly clearCompletedButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.getByTestId('todo-item');
    this.footer = page.getByTestId('footer');
    // The counter has no data-testid, only a CSS class.
    this.todoCount = this.footer.locator('.todo-count');
    this.clearCompletedButton = page.getByRole('button', { name: 'Clear completed' });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async addTodo(title: string): Promise<void> {
    await this.newTodoInput.fill(title);
    await this.newTodoInput.press('Enter');
  }

  /** Finds an item by its exact title, so "Buy milk" does not match "Buy milk 2". */
  todoItem(title: string): Locator {
    return this.todoItems.filter({
      has: this.page.getByTestId('todo-item-label').getByText(title, { exact: true }),
    });
  }

  async toggleTodo(title: string): Promise<void> {
    await this.todoItem(title).getByTestId('todo-item-toggle').click();
  }

  async deleteTodo(title: string): Promise<void> {
    const item = this.todoItem(title);
    // The delete button (x) is visible only on hover.
    await item.hover();
    await item.getByTestId('todo-item-button').click();
  }

  async editTodo(oldTitle: string, newTitle: string): Promise<void> {
    const item = this.todoItem(oldTitle);
    await item.getByTestId('todo-item-label').dblclick();
    const editInput = this.todoItems.getByTestId('text-input');
    await expect(editInput).toBeVisible();
    await editInput.fill(newTitle);
    await editInput.press('Enter');
  }

  async openFilter(name: 'All' | 'Active' | 'Completed'): Promise<void> {
    await this.page.getByRole('link', { name, exact: true }).click();
  }

  async expectItemsLeft(text: string): Promise<void> {
    await expect(this.todoCount).toHaveText(text);
  }
}
