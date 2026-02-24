import { useEffect } from "react";
import { useDispatch } from "react-redux";
import api, { setAccessToken } from "../../services/api";
import { setUserData } from "../../redux/userSlice";
import { useNavigate } from "react-router-dom";

const OAuthSuccess = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const refreshRes = await api.get("/refresh", {
          withCredentials: true,
        });

        setAccessToken(refreshRes.data.accessToken);

        const meRes = await api.get("/me");
        dispatch(setUserData(meRes.data.user));

        navigate("/");
      } catch {
        navigate("/signin");
      }
    };

    bootstrap();
  }, [dispatch, navigate]);

  return <div>Signing you in...</div>;
};

export default OAuthSuccess;