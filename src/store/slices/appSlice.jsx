import {createSlice} from "@reduxjs/toolkit";
    const initialState = {
        user :"Disha",
        theme:"light"
    };
    const appSlice = createSlice({
        name:"app",
        initialState,
        reducers : {
            toggleTheme:(state)=>{
                state.theme = state.theme ==="light"?"dark":"light";

            },
            setUser:(state,actions)=>{
                state.user = actions.payload;

            }

        }

        
    })
    export const {toggleTheme , setUser} = appSlice.actions;
    export default appSlice.reducer;