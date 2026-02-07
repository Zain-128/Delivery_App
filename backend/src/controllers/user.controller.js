


export const registerUser = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;
        const user = await createUser(firstName, lastName, email, password);
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}