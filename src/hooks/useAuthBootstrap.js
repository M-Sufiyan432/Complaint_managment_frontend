import { useEffect, useRef } from "react";
import api, { setAccessToken } from "../services/api";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

const useAuthBootstrap = () => {
  const dispatch = useDispatch();
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;

    const bootstrap = async () => {
      try {
        const refreshRes = await api.get("/refresh");
        setAccessToken(refreshRes.data.accessToken);

        const meRes = await api.get("/me");
        dispatch(setUserData(meRes.data.user ?? meRes.data));
      } catch {
        dispatch(setUserData(null));
      }
    };

    bootstrap();
  }, [dispatch]);
};

export default useAuthBootstrap;
