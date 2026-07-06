import Header from '@/components/Header';
import React, { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [taskText, setTaskText] = useState('');
  const [tasks, setTasks] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const userId = typeof window !== 'undefined' ? window.localStorage.getItem('taskflow-user-id') : null;

  useEffect(() => {
    if (!userId) return;

    const loadTasks = async () => {
      try {
        const res = await fetch(`/api/tasks?userId=${encodeURIComponent(userId)}`);
        const data = await res.json();
        if (res.ok) {
          setTasks(data.tasks || []);
        }
      } catch (error) {
        console.error(error);
      }
    };

    loadTasks();
  }, [userId]);

  const syncTasks = async (nextTasks) => {
    if (!userId) return;

    setIsSaving(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/tasks', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, tasks: nextTasks })
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data?.error || 'Unable to save tasks.');
      }
      setTasks(data.tasks || []);
    } catch (error) {
      console.error(error);
      setErrorMsg(error.message || 'Unable to save tasks.');
    } finally {
      setIsSaving(false);
    }
  };

  const addTask = async (event) => {
    event.preventDefault();
    const trimmed = taskText.trim();
    if (!trimmed || !userId) return;

    const nextTasks = [{
      id: Date.now(),
      text: trimmed,
      completed: false,
    }, ...tasks];

    setTaskText('');
    await syncTasks(nextTasks);
  };

  const toggleTask = async (taskId) => {
    const nextTasks = tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    await syncTasks(nextTasks);
  };

  const removeTask = async (taskId) => {
    const nextTasks = tasks.filter((task) => task.id !== taskId);
    await syncTasks(nextTasks);
  };

  const clearCompleted = async () => {
    const nextTasks = tasks.filter((task) => !task.completed);
    await syncTasks(nextTasks);
  };

  const clearAll = async () => {
    await syncTasks([]);
  };

  const remaining = tasks.filter((task) => !task.completed).length;

  return (
	<>
  <title>TaskFlow - Dashboard</title>
	<Header />
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[32px] border border-[var(--card-border)] bg-[var(--card)] p-6 shadow-sm sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.35em] text-blue-600">TaskFlow</p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
                Todo list
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base">
                Add tasks, mark them done, and keep your work organized. Your list is saved locally so it stays here between visits.
              </p>
            </div>
            <div className="rounded-3xl border border-[var(--input-border)] bg-white/80 px-5 py-4 shadow-sm backdrop-blur">
              <p className="text-xs uppercase tracking-[0.35em] text-black">Remaining</p>
              <p className="mt-2 text-3xl font-semibold text-black">{remaining}</p>
            </div>
          </div>

          <form onSubmit={addTask} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="new-task" className="sr-only">New task</label>
            <input
              id="new-task"
              value={taskText}
              onChange={(event) => setTaskText(event.target.value)}
              placeholder="What do you want to do next?"
              className="w-full rounded-3xl border border-[var(--input-border)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            />
            <button
              type="submit"
              disabled={isSaving || !userId}
              className="inline-flex items-center justify-center rounded-3xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSaving ? 'Saving...' : 'Add task'}
            </button>
          </form>

          {errorMsg && <p className="mt-3 text-sm text-red-500">{errorMsg}</p>}

          <section className="mt-10">
            {tasks.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-[var(--card-border)] bg-[var(--background)] px-6 py-16 text-center text-sm text-[var(--muted)]">
                Your todo list is empty. Add a task to start tracking your day.
              </div>
            ) : (
              <ul className="space-y-3">
                {tasks.map((task) => (
                  <li
                    key={task.id}
                    className="flex flex-col gap-4 rounded-3xl border border-[var(--card-border)] bg-white/90 p-4 shadow-sm sm:flex-row sm:items-center"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className={`inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border-2 transition ${task.completed ? 'border-emerald-500 bg-emerald-500 text-black' : 'border-[var(--input-border)] text-[var(--muted)] hover:border-blue-500 hover:text-blue-600'}`}
                    >
                      {task.completed ? '✓' : ''}
                    </button>

                    <div className="flex-1">
                      <p className={`text-sm font-medium ${task.completed ? 'text-black line-through' : 'text-black'}`}>
                        {task.text}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeTask(task.id)}
                      className="inline-flex items-center justify-center rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-500 hover:text-white"
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {tasks.length > 0 && (
            <div className="mt-8 flex flex-col gap-3 border-t border-[var(--card-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-[var(--muted)]">
                {tasks.length} task{tasks.length === 1 ? '' : 's'} total, {remaining} remaining
              </p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={clearCompleted}
                  className="rounded-3xl border border-[var(--input-border)] px-4 py-2 text-sm text-[var(--foreground)] transition hover:bg-[var(--card)]"
                >
                  Clear completed
                </button>
                <button
                  type="button"
                  onClick={clearAll}
                  className="rounded-3xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-500"
                >
                  Clear all
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </main>
	</>
  );
}
