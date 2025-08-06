export const characterReducer = (state, action) => {
    switch (action.type) {
        case 'initialize':
            return action.payload;

        case 'add':
            return [...state, action.payload];

        case 'update':
            return state.map(c =>
                c.id === action.payload.id ? action.payload : c
            );

        case 'delete':
            return state.filter(c => c.id !== action.payload);

        default:
            return state;
    }
};