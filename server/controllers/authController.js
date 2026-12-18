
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
    const {
        name,
        email,
        password,
        confirmPassword,
    } = req.body || {};

    // 1. Validate required fields individually.
    if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Name is required.',
        });
    }

    if (typeof email !== 'string' || !email.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Email address is required.',
        });
    }

    if (typeof password !== 'string' || !password.trim()) {
        return res.status(400).json({
            success: false,
            message: 'Password is required.',
        });
    }

    if (
        typeof confirmPassword !== 'string' ||
        !confirmPassword.trim()
    ) {
        return res.status(400).json({
            success: false,
            message: 'Please confirm your password.',
        });
    }

    // 2. Validate password length.
    if (password.length < 8 || password.length > 10) {
        return res.status(400).json({
            success: false,
            message: 'Password must be between 8 and 10 characters.',
        });
    }

    // 3. Require an uppercase letter.
    if (!/[A-Z]/.test(password)) {
        return res.status(400).json({
            success: false,
            message: 'Password must contain at least one uppercase letter.',
        });
    }

    // 4. Require a number.
    if (!/[0-9]/.test(password)) {
        return res.status(400).json({
            success: false,
            message: 'Password must contain at least one number.',
        });
    }

    // 5. Require @ symbol.
    if (!/@/.test(password)) {
        return res.status(400).json({
            success: false,
            message: 'Password must contain the @ symbol.',
        });
    }

    // 6. Check password confirmation.
    if (password !== confirmPassword) {
        return res.status(400).json({
            success: false,
            message: 'Passwords do not match.',
        });
    }

    // 7. Normalize email.
    const normalizedEmail = email.trim().toLowerCase();

    // 8. Check existing account.
    const existingUser = await findUserByEmail(normalizedEmail);

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: 'An account with this email already exists.',
        });
    }

    // 9. Hash password.
    const passwordHash = await bcrypt.hash(password, 12);

    // 10. Create user.
    const user = await createUser(
        name.trim(),
        normalizedEmail,
        passwordHash
    );

    // 11. Create authenticated session.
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
