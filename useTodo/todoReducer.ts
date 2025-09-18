
export type stateType = {
    id: number;
    description: string;
    done: boolean;
}

export type ActionType = {
    type: string;
    payload: stateType
};

export const todoReducer = (initialState: stateType[], action: ActionType) => {
    switch (action.type) {
        case '[TODO] Add Todo':
            return [...initialState, action.payload];

        case '[TODO] Remove Todo':
            return initialState.filter(todo => todo.id !== action.payload.id);

        case '[TODO] Toggle Todo':
            return initialState.map(todo => {

                if (todo.id === action.payload.id) {
                    return {
                        ...todo,
                        done: !todo.done
                    };
                }

                return todo;
            });

        default:
            return initialState;
    }
};
