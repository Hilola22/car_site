import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface ICar {
  id: number;
  name: string;
  price: string | number;
  brand: string;
  color: string[];
}

interface ICarData {
  value: ICar[];
  editingItem: null | ICar;
}

const jsonData = localStorage.getItem("cars");

const initialState: ICarData = {
  value: jsonData ? JSON.parse(jsonData) : [],
  editingItem: null,
};

export const carSlice = createSlice({
  name: "cars",
  initialState,
  reducers: {
    add: (state, action: PayloadAction<ICar>) => {
      state.value.push(action.payload);
      localStorage.setItem("cars", JSON.stringify(state.value));
    },
    del: (state, action: PayloadAction<number>) => {
      state.value = state.value.filter((item) => item.id !== action.payload);
      localStorage.setItem("cars", JSON.stringify(state.value));
    },
    setEditingCar: (state, action: PayloadAction<ICar>) => {
      state.editingItem = action.payload;
    },
    update: (state, action: PayloadAction<ICar>) => {
      state.value = state.value.map((item) =>
        item.id === action.payload.id ? action.payload : item
      );
      state.editingItem = null;
      localStorage.setItem("cars", JSON.stringify(state.value));
    },
  },
});

export const { add, del, setEditingCar, update } = carSlice.actions;

export default carSlice.reducer;
