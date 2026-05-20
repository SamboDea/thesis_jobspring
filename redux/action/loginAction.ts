import { AppDispatch } from "@/redux/store";
import {
    submitStart,
    submitSuccess,
    submitFailure,
} from "@/redux/slice/loginSlice";

export const loginUserAction = (
    email: string,
    password: string
) => async (dispatch: AppDispatch) => {
    dispatch(submitStart());

    try {
        const res = await fetch("/api/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password }),
        });

        if (!res.ok) {
            const err = await res.json();
            console.error(err.message || "Login failed");
            dispatch(submitFailure());
            return;
        }

        const data = await res.json();
        dispatch(submitSuccess());

        // e.g. save token to localStorage or redirect
        // localStorage.setItem("token", data.token);
        // router.push("/dashboard");

    } catch (error) {
        console.error("Network error. Please try again.", error);
        dispatch(submitFailure());
    }
};