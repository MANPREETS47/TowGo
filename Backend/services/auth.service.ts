import { UserModel } from "../models/user.models";

export const authenticateUser = async (userDetails: { phoneNumber: string}) => {

    const user = await UserModel.findOne({ phoneNumber: userDetails.phoneNumber });
    if (!user) {
        throw new Error("User not found");
    }
    // Here you can add password verification logic if needed
    return user;
}
