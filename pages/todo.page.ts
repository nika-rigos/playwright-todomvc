import { Page, Locator, expect } from '@playwright/test';

export class TodoPage {
  readonly page: Page;
  readonly newTodoInput: Locator;
  readonly todoItems: Locator;
  readonly todoCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.newTodoInput = page.getByPlaceholder('What needs to be done?');
    this.todoItems = page.locator('.todo-list li');
    this.todoCount = page.locator('.todo-count');
  }

  async goto() {
    await this.page.goto('https://demo.playwright.dev/todomvc');
  }

  async addTodo(text: string) {
    await this.newTodoInput.fill(text);
    await this.newTodoInput.press('Enter');
  }

  async completeTodo(text: string) {
    const todo = this.todoItems.filter({ hasText: text });
    await todo.locator('.toggle').check();
  }

  async editTodo(oldText: string, newText: string) {
    const todo = this.todoItems.filter({ hasText: oldText });
    await todo.dblclick();
    const editInput = todo.locator('.edit');
    await editInput.fill(newText);
    await editInput.press('Enter');
  }

  async filterBy(filter: 'All' | 'Active' | 'Completed') {
    await this.page.getByRole('link', { name: filter }).click();
  }

  async expectTodoVisible(text: string) {
    await expect(this.todoItems.filter({ hasText: text })).toBeVisible();
  }
  
  async expectTodoNotVisible(text: string) {
  await expect(this.todoItems.filter({ hasText: new RegExp(`^${text}$`) })).toHaveCount(0);
  }

  async expectItemCount(text: string) {
    await expect(this.todoCount).toHaveText(text);
  }
}