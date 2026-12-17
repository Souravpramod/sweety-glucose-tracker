
import bcrypt from 'bcrypt';
import { findUserById } from '../models/userModel.js';
import {
  createUser,
  findUserByEmail,
} from '../models/userModel.js';


export async function getMe(req, res) {
  const user = await findUserById(req.session.user.id);

  if (!user) {
    req.session.destroy(() => {});

    return res.status(401).json({
      success: false,
      message: 'User account not found.',
    });
  }

  return res.status(200).json({
    success: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
}



function regenerateSession(req) {
  return new Promise((resolve, reject) => {
    req.session.regenerate((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}


function saveSession(req) {
  return new Promise((resolve, reject) => {
    req.session.save((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
}


export async function signup(req, res) {
  const { name, email, password } = req.body;


  if (!name || !email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Name, email and password are required.',
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  const existingUser = await findUserByEmail(normalizedEmail);

  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: 'An account with this email already exists.',
    });
  }

  const passwordHash = await bcrypt.hash(password, 12);

  const user = await createUser(
    name.trim(),
    normalizedEmail,
    passwordHash
  );

  await regenerateSession(req);

  req.session.user = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  await saveSession(req);

  return res.status(201).json({
    success: true,
    message: 'Account created successfully.',
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  });
}


export async function login(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Email and password are required.',
    });
  }

  const normalizedEmail = email.trim().toLowerCase();

  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.',
    });
  }

  const passwordMatches = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!passwordMatches) {
    return res.status(401).json({
      success: false,
      message: 'Invalid email or password.',
    });
  }

  await regenerateSession(req);

  req.session.user = {
    id: user.id,
    name: user.name,
    email: user.email,
  };

  await saveSession(req);

  return res.status(200).json({
    success: true,
    message: 'Login successful.',
    user: req.session.user,
  });
}


export async function logout(req, res) {
  if (!req.session) {
    return res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    });
  }

  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: 'Unable to log out.',
      });
    }

    res.clearCookie('connect.sid');

    return res.status(200).json({
      success: true,
      message: 'Logged out successfully.',
    });
  });
}
