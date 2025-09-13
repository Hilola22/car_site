import { memo } from "react";
import Home from "./home/Home";
import MainLayout from "./layout";
import { Route, Routes } from "react-router-dom";
import Cars from "./cars/Cars";
import AddCar from "./home/addCar/AddCar";

const AppRouter = () => {
  return (
    <>
      <Routes>
        <Route path={"/"} element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cars" element={<Cars />} />
          <Route path="/add-car" element={<AddCar />} />
        </Route>
      </Routes>
    </>
  );
};

export default memo(AppRouter);
