import userModel from "../models/user.model.js"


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


export const getUserById = async (id) => {
    const user = await userModel.findById(id);
    return user;
}

export const getUserByEmail = async (email) => {
    const user = await userModel.findOne({ email });
    return user;
}
