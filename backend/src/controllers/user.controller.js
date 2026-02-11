import customAsyncHandler from "../middlewares/AsyncHandler.js";
import { createUser, getUserByEmail } from "../services/user.service.js";



export const registerUser = customAsyncHandler(async (req, res, next) => {


    console.log(req.body);
    const { firstName, lastName, email, password } = req.body;
    const existingUser = await getUserByEmail(email);
    if (existingUser) {
        return next({
            statusCode: 400,
            message: "User already exists"
        })
    }

    console.log(firstName, lastName, email, password);
    const user = await createUser(firstName, lastName, email, password);
    res.status(201).json(user);

    res.status(500).json({ message: error.message });

})