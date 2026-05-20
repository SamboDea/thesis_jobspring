import { AppDispatch } from "@/redux/store";
import {
    submitStart,
    submitSuccess,
    submitFailure,
} from "@/redux/slice/registerSlice";

export interface RegisterPayload {
    name: string;
    email: string;
    password: string;
    role: "seeker" | "company";
    contactPerson?: string;
    website?: string;
}

export const registerUserAction = (payload: RegisterPayload) => async (dispatch: AppDispatch) => {
    dispatch(submitStart());

    try {
        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
        });

        if (!res.ok) {
            const err = await res.json();
            console.error(err.message || "Registration failed");
            dispatch(submitFailure());
            return;
        }

        const data = await res.json();
        dispatch(submitSuccess());
    } catch (error) {
        console.error("Network error. Please try again.", error);
        dispatch(submitFailure());
    }
};
