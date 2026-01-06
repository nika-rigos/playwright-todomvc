import { test, expect } from '../fixtures/todo.fixture';

test.describe('TodoMVC Automation Tests', () => {

  test('TC-01 Add a new todo item', async ({ todoPage }) => {
    await todoPage.addTodo('Learn Playwright');
    await todoPage.expectTodoVisible('Learn Playwright');
    await todoPage.expectItemCount('1 item left');
  });

  test('TC-02 Prevent adding empty todo', async ({ todoPage }) => {
    await todoPage.newTodoInput.press('Enter');
    await expect(todoPage.todoItems).toHaveCount(0);
  });

  test('TC-03 Mark todo as complete', async ({ todoPage }) => {
    await todoPage.addTodo('Write tests');
    await todoPage.completeTodo('Write tests');
    await todoPage.expectItemCount('0 items left');
  });

  test('TC-05 Edit an existing todo', async ({ todoPage }) => {
  const original = 'Task A';
  const updated = 'Task A - Updated';

  await todoPage.addTodo(original);
  await todoPage.editTodo(original, updated);

  await todoPage.expectTodoVisible(updated);
  await todoPage.expectTodoNotVisible(original);
});

  test('TC-08 Filter completed todos', async ({ todoPage }) => {
    await todoPage.addTodo('Active Task');
    await todoPage.addTodo('Completed Task');
    await todoPage.completeTodo('Completed Task');

    await todoPage.filterBy('Completed');
    await todoPage.expectTodoVisible('Completed Task');
    await todoPage.expectTodoNotVisible('Active Task');
  });

});