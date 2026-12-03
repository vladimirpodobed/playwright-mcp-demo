import { test, expect } from './fixtures/todo-fixture';

test.describe('Todo app', () => {
  test('creates one todo item', async ({ todoPage }) => {
    await todoPage.addTodo('Buy milk');

    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItem('Buy milk')).toBeVisible();
    await todoPage.expectItemsLeft('1 item left!');
  });

  test('creates two todo items', async ({ todoPage }) => {
    await todoPage.addTodo('Buy milk');
    await todoPage.addTodo('Walk the dog');

    await expect(todoPage.todoItems).toHaveCount(2);
    await todoPage.expectItemsLeft('2 items left!');
  });

  test('completes a todo item', async ({ todoPage }) => {
    await todoPage.addTodo('Buy milk');

    await todoPage.toggleTodo('Buy milk');

    const item = todoPage.todoItem('Buy milk');
    await expect(item.getByTestId('todo-item-toggle')).toBeChecked();
    await expect(item).toHaveClass(/completed/);
    await todoPage.expectItemsLeft('0 items left!');
  });

  test('deletes a todo item and hides the footer', async ({ todoPage }) => {
    await todoPage.addTodo('Buy milk');

    await todoPage.deleteTodo('Buy milk');

    await expect(todoPage.todoItems).toHaveCount(0);
    await expect(todoPage.footer).toBeHidden();
  });

  test('clears completed items and keeps active ones', async ({ todoPage }) => {
    await todoPage.addTodo('Buy milk');
    await todoPage.addTodo('Walk the dog');
    await todoPage.toggleTodo('Buy milk');

    await todoPage.clearCompletedButton.click();

    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItem('Walk the dog')).toBeVisible();
    await todoPage.expectItemsLeft('1 item left!');
  });

  test('shows only completed items in the Completed filter', async ({ todoPage, page }) => {
    await todoPage.addTodo('Buy milk');
    await todoPage.addTodo('Walk the dog');
    await todoPage.toggleTodo('Buy milk');

    await todoPage.openFilter('Completed');

    await expect(page).toHaveURL(/#\/completed$/);
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItem('Buy milk')).toBeVisible();
  });

  test('shows only active items in the Active filter', async ({ todoPage, page }) => {
    await todoPage.addTodo('Buy milk');
    await todoPage.addTodo('Walk the dog');
    await todoPage.toggleTodo('Buy milk');

    await todoPage.openFilter('Active');

    await expect(page).toHaveURL(/#\/active$/);
    await expect(todoPage.todoItems).toHaveCount(1);
    await expect(todoPage.todoItem('Walk the dog')).toBeVisible();
  });

  test('renames a todo item with double click', async ({ todoPage }) => {
    await todoPage.addTodo('Buy milk');

    await todoPage.editTodo('Buy milk', 'Buy bread');

    await expect(todoPage.todoItem('Buy bread')).toBeVisible();
    await expect(todoPage.todoItem('Buy milk')).toHaveCount(0);
  });

  test('does not add an empty or whitespace-only item', async ({ todoPage }) => {
    await todoPage.addTodo('');
    await todoPage.addTodo('   ');

    await expect(todoPage.todoItems).toHaveCount(0);
    await expect(todoPage.footer).toBeHidden();
  });

  test('disables Clear completed when nothing is completed', async ({ todoPage }) => {
    await todoPage.addTodo('Buy milk');

    await expect(todoPage.clearCompletedButton).toBeDisabled();
  });
});
