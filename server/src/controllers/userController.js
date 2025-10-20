const { validationResult } = require('express-validator');
const UserService = require('../services/userService');

class UserController {
  /**
   * Register new user
   * POST /api/users/register
   */
  static async register(req, res) {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { email, password } = req.body;

      // Register user
      const result = await UserService.register(email, password);

      res.status(201).json(result);
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Login user
   * POST /api/users/login
   */
  static async login(req, res) {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array(),
        });
      }

      const { email, password } = req.body;

      // Login user
      const result = await UserService.login(email, password);

      res.status(200).json(result);
    } catch (error) {
      res.status(401).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get user profile
   * GET /api/users/profile
   * Protected route
   */
  static async getProfile(req, res) {
    try {
      const result = await UserService.getProfile(req.user.id);
      res.status(200).json(result);
    } catch (error) {
      res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }

  /**
   * Get all users
   * GET /api/users
   * Protected route
   */
  static async getAllUsers(req, res) {
    try {
      const result = await UserService.getAllUsers();
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
}

module.exports = UserController;
