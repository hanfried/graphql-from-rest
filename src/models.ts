export interface TodoCreate {
  title: string;
  userId: number;
}
export interface TodoUpdate {
  title?: string | undefined;
  completed?: boolean | undefined;
}

export type Models = {
  ['Todo']: {
    completed: {
      args: Record<string, never>;
    };
    title: {
      args: Record<string, never>;
    };
    userId: {
      args: Record<string, never>;
    };
    id: {
      args: Record<string, never>;
    };
  };
  ['Query']: {
    todos: {
      args: Record<string, never>;
    };
    getTodoById: {
      args: {
        id: number;
      };
    };
  };
  ['Mutation']: {
    createTodo: {
      args: {
        todo: TodoCreate;
      };
    };
    updateTodo: {
      args: {
        id: unknown;
        todo: TodoUpdate;
      };
    };
    deleteTodo: {
      args: {
        id: unknown;
      };
    };
  };
};

export type Directives = unknown;

export type Scalars = unknown;

export interface Todo {
  completed?: boolean | undefined;
  title: string;
  userId: number;
  id: number;
}
export interface Query {
  todos: Array<Todo>;
  getTodoById?: Todo | undefined;
}
export interface Mutation {
  createTodo?: Todo | undefined;
  updateTodo?: Todo | undefined;
  deleteTodo?: boolean | undefined;
}
