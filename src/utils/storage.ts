import { BoardState } from '../types';

const STORAGE_KEY = 'trello-todo-board';

export const defaultBoard: BoardState = {
  tasks: {},
  columns: {
    'col-daily': {
      id: 'col-daily',
      title: 'Daily Tasks',
      color: '#0079bf',
      taskIds: [],
    },
    'col-todo': {
      id: 'col-todo',
      title: 'To Do',
      color: '#61bd4f',
      taskIds: [],
    },
    'col-inprogress': {
      id: 'col-inprogress',
      title: 'In Progress',
      color: '#f2d600',
      taskIds: [],
    },
    'col-done': {
      id: 'col-done',
      title: 'Done',
      color: '#eb5a46',
      taskIds: [],
    },
  },
  columnOrder: ['col-daily', 'col-todo', 'col-inprogress', 'col-done'],
};

export function loadBoard(): BoardState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return defaultBoard;
}

export function saveBoard(board: BoardState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
}
