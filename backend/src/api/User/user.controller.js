import { user } from "./user.modal.js";

export const getusers = async (req, res) => {
  try {
    const query = { _id: { $ne: req.userId } };
    const response = await user.find(query);
    res.status(200).json({ message: "fetch successfull", user: response });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Error while getting users" });
  }
};

export const createuser = async (req, res) => {
  try {
    const users = {
      username: req.body.username,
      email: req.body.email,
      password: req.body.password,
    };

    // const { username , email , password} = req.body;

    await user.create(users);

    if (!users.username || !users.email || !users.password) {
      return res
        .status(400)
        .json({ message: error.message || "All field required." });
    }
    res.status(201).json({ message: "User created successfully!" });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Error while creating user" });
  }
};

export const deleteuser = async (req, res) => {
  try {
    const { id } = req.params;

    const data = await user.findById(id);
    if (!data) {
      res.status(400).json({ message: "User not found" });
    }

    await user.findByIdAndDelete(id);

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Error while deleting user" });
  }
};

export const updateuser = async (req, res) => {
  try {
    const { id } = req.params;
    const update = req.body;

    if (!id) {
      res.status(400).json({ message: "Userid not found" });
    }

    if (!update || Object.keys(update).length === 0) {
      res.status(400).json({ message: "No data provided" });
    }

    const updated = await user.updateOne({ _id: id }, update);

    if (updated.matchedCount === 0) {
      res.status(400).json({ message: "User not found" });
    }

    res.status(200).json({ message: "User updated successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: error.message || "Error while updating user" });
  }
};

