import { toast } from "sonner"

export const successToast = (message) => {
    toast.success(message);
}

export const errorToast = (message) => {
    toast.error(message);
}

export const successMsg = {
    login: "Login successful",
    changePassword: "Password changed successfully",
    updateProfile: "Profile updated successfully"
}