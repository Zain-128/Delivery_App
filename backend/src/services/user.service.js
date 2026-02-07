import userModel from "../models/user.model"


export const createUser = async (firstName, lastName, email, password) => {
    const user = await userModel
        .create({
            fullName: {
                firstName,
                lastName
            },
            email,
            password
        })

    return user;
}