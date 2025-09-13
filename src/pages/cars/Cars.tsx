import { memo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../../lib";
import { useNavigate } from "react-router-dom";
import { del, setEditingCar, type ICar } from "../../lib/features/carSlice";
import { Plus } from "lucide-react";
import carimg from "../../assets/car.png";

const Cars = () => {
  const cars = useSelector((state: RootState) => state.cars.value);
  const editingItem = useSelector((state: RootState) => state.cars.editingItem);
  console.log(editingItem);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleUpdate = (item: ICar) => {
    dispatch(setEditingCar(item));
    navigate("/add-car");
  };
  return (
    <div className="Cars container mx-auto ">
      <h2 className="text-center text-[30px] relative font-semibold text-blue-700 mb-10">
        Cars
      </h2>
      <div className="grid grid-cols-5 gap-6">
        {cars?.map((car: ICar) => (
          <div
            key={car.id}
            className="min-w-[300px] bg-white  rounded-3xl shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300 cursor-pointer border border-gray-200 overflow-hidden"
          >
            <div className="flex justify-center mt-6 mx-auto">
              <img
                src={carimg}
                alt=""
                className="size-40 rounded-full object-cover outline-1 outline-blue-500"
              />
            </div>
            <div className="flex flex-col items-center p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-1">
                Name: {car.name}
              </h3>
              <p className="text-gray-600 mb-2 text-sm">
                <strong>Brand: </strong>
                {car.brand}
              </p>
              <p className="text-gray-500 text-xs mb-4 truncate">
                <strong>Price: </strong>${car.price}
              </p>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                {car.color.map((clr, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs font-medium rounded-full shadow-sm "
                    style={{
                      backgroundColor: clr,
                      color:
                        clr === "White" || clr === "DeepRed" ? "black" : "#fff",
                    }}
                  >
                    {clr}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  className="px-4 py-2 bg-blue-500 hover:bg-blue-800 text-white text-sm font-semibold rounded-xl shadow-md transition-colors"
                  onClick={() => handleUpdate(car)}
                >
                  update
                </button>
                <button
                  className="px-4 py-2 bg-red-500 hover:bg-red-800 text-white text-sm font-semibold rounded-xl shadow-md transition-colors"
                  onClick={() => dispatch(del(car.id))}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        <div
          onClick={() => navigate("/add-car")}
          className="flex items-center justify-center rounded-xl text-white font-bold text-center size-10 bg-blue-500 absolute right-10 bottom-10 hover:bg-blue-700 active:bg-blue-800"
        >
          <Plus className="" />
        </div>
      </div>

      {/* <div>
        {cars?.map((car: ICar) => (
          <div key={car.id}>
            <h3>{car.name}</h3>
            <p>
              <strong>{car.price}</strong>
            </p>
            <p>{car.brand}</p>
            <p>{car.color}</p>
            <button onClick={() => dispatch(del(car.id))}>Delete</button>
            <button onClick={() => handleUpdate(car)}>update</button>
          </div>
        ))}
      </div> */}
    </div>
  );
};

export default memo(Cars);
