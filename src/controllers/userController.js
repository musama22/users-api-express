import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "../data/users.json");

const loadUsers = async () => {
  try {
    const data = await fs.readFile(filePath, "utf-8");
    return JSON.parse(data) || [];
  } catch (error) {
    if (error.code === "ENOENT") {
      return [];
    }
  }
};

const saveUsers = async (users) => {
  await fs.writeFile(filePath, JSON.stringify(users, null, 2));
};

export const getUsers = async (req, res) => {
  const users = await loadUsers();
  res.json(users);
};

export const addUser = async (req, res) => {
  const users = await loadUsers();
  const newUser = { id: Date.now(), ...req.body };
  users.push(newUser);
  await saveUsers(users);
  res.status(201).json(newUser);
};

export const updateUser = async (req, res) => {
  const users = await loadUsers();
  const index = users.findIndex((user) => user.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }
  users[index] = { ...users[index], ...req.body };
  await saveUsers(users);
  res.json(users[index]);
};

export const deleteUser = async (req, res) => {
  const users = await loadUsers();
  const filteredUsers = users.filter(
    (user) => user.id !== parseInt(req.params.id)
  );
  if (users.length === filteredUsers.length) {
    return res.status(404).json({ message: "User not found" });
  }
  await saveUsers(filteredUsers);
  res.status(204).end();
};
