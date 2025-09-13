import {
  memo,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../../lib";
import { add, update } from "../../../lib/features/carSlice";
import { useNavigate } from "react-router-dom";

interface ICar {
  id: number;
  name: string;
  price: string | number;
  brand: string;
  color: string[];
}

const colorOptions = [
  { name: "Red", class: "bg-red-500" },
  { name: "DeepRed", class: "bg-red-700" },
  { name: "Blue", class: "bg-blue-500" },
  { name: "Ornage", class: "bg-orange-500" },
  { name: "Yellow", class: "bg-yellow-400" },
  { name: "green", class: "bg-green-800" },
  { name: "Black", class: "bg-black" },
  { name: "White", class: "bg-gray-200" },
  { name: "Gray", class: "bg-gray-500" },
  { name: "darkblue", class: "bg-blue-900" },
];

const initialState: ICar = {
  id: 0,
  name: "",
  price: "",
  brand: "",
  color: [],
};

const HomeCars = () => {
  const [formData, setFormData] = useState<ICar>(initialState);
  const editingItem = useSelector((state: RootState) => state.cars.editingItem);
    const dispatch = useDispatch();
    const navigate = useNavigate();

  useEffect(() => {
    if (editingItem) {
      setFormData(editingItem);
    }
  }, [editingItem]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (editingItem) {
      const updatedItem: ICar = {
        ...formData,
        id: editingItem.id,
      };
      dispatch(update(updatedItem));
    } else {
      const car: ICar = {
        ...formData,
        id: Date.now(),
      };
      dispatch(add(car));
    }

    setFormData(initialState);
  };

    const selectColor = (color: string) => {
      setFormData((prev) => {
        const newColors = prev.color.includes(color)
          ? prev.color.filter((c) => c !== color)
          : [...prev.color, color];

        return { ...prev, color: newColors };
      });
    };


  return (
    <div className="flex justify-center mt-16 p-8">
      <section className="w-full max-w-2xl bg-blue-40 shadow-lg rounded-xl p-10">
        <h2 className="text-3xl font-bold mb-6 text-center">Add Your Car</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5    ">
          <input
            name="name"
            type="text"
            placeholder="Car Name"
            value={formData.name}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            name="price"
            type="number"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            required
          />
          <input
            name="brand"
            type="text"
            placeholder="Brand"
            value={formData.brand}
            onChange={handleChange}
            className="border border-gray-300 p-3 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
            required
          />

          <div className="flex flex-col">
            <label className="mb-2 font-medium">Select Color(s)</label>
            <div className="flex gap-2 flex-wrap">
              {colorOptions.map((color) => (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => selectColor(color.name)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    formData.color.includes(color.name)
                      ? "border-gray-400 scale-110"
                      : "border-gray-300"
                  } ${color.class} transition transform`}
                ></button>
              ))}
            </div>
            {formData.color.length > 0 && (
              <p className="text-sm text-gray-500 mt-1">
                Selected: {formData.color.join(", ")}
              </p>
            )}
          </div>

          <button
            type="submit"
            onClick={() => navigate("/cars")}
            className="bg-blue-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-blue-700 transition"
          >
            {editingItem ? "save" : "Add Car"}
          </button>
          {editingItem && <button type="button">cancel</button>}
        </form>
      </section>
    </div>
  );
};

export default memo(HomeCars);
