import User from "../models/userModel.js";


// Create a new user

const createUser = async (req, res) => {
    try {
        const {name, email, age} = req.body;
        if (!name || !email) {
            return res.status(400).json({ message: "Name and email are required" });
        };
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already exists" });
        }
        const newUser = new User({ name, email, age });
        const savedUser = await newUser.save();
        res.status(201).json({ message: "User created successfully", user: savedUser });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
};

// Get all users

const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json({ message: "Users retrieved successfully", users });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

// update user

const updateUser = async (req, res) => {
    try {
        const {id} = req.params;
        const {name, email, age} = req.body;
        const updatedUser = await User.findByIdAndUpdate(id, {name, email, age}, {new: true});
        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User updated successfully", user: updatedUser });
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message });
    }
}

// delete user

const deleteUser = async (req, res) => {
    try {
        const {id} = req.params;
        const deletedUser = await User.findByIdAndDelete(id);
        if(!deletedUser) {
            return res.status(404).json({message: "User not found"});
        }
        res.status(200).json({message: "User deleted successfully", user: deletedUser});
    } catch (error) {
       res.status(500).json({message: "Server error", error: error.message});
    }
}

export { createUser, getAllUsers, updateUser, deleteUser };