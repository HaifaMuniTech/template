const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../../config/config');

class UserService {
  /**
   * Register a new user
   * @param {string} email - User email
   * @param {string} password - Plain text password
   * @returns {Promise<Object>} User data with token
   */
  static async register(email, password) {
    try {
      // Check if user already exists
      const existingUser = await User.findByEmail(email);
      if (existingUser) {
        throw new Error('Email already registered');
      }

      // Hash password with 12 rounds of salt
      const hashedPassword = await bcrypt.hash(password, config.bcrypt.saltRounds);

      // Create user
      const user = await User.create(email, hashedPassword);

      // Generate JWT token
      const token = jwt.sign(
        { id: user.id, email: user.email },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
      );

      return {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          created_at: user.created_at,
        },
        token,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Login user
   * @param {string} email - User email
   * @param {string} password - Plain text password
   * @returns {Promise<Object>} User data with token
   */
  static async login(email, password) {
    try {
      // Find user by email
      const user = await User.findByEmail(email);
      if (!user) {
        throw new Error('Invalid email or password');
      }

      // Compare passwords
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new Error('Invalid email or password');
      }

      // Generate JWT token
      const token = jwt.sign(
        { id: user.id, email: user.email },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
      );

      return {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          created_at: user.created_at,
        },
        token,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get user profile by ID
   * @param {number} userId - User ID
   * @returns {Promise<Object>} User data
   */
  static async getProfile(userId) {
    try {
      const user = await User.findById(userId);
      if (!user) {
        throw new Error('User not found');
      }

      return {
        success: true,
        user,
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all users
   * @returns {Promise<Object>} List of users
   */
  static async getAllUsers() {
    try {
      const users = await User.findAll();
      return {
        success: true,
        users,
        count: users.length,
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = UserService;
