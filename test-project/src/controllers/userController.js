class UserController {
  /**
   * UserController handles all user-related operations
   */
  constructor(userService) {
    this.userService = userService;
  }

  async getAllUsers() {
    return await this.userService.findAll();
  }

  // Missing documentation
  async getUserById(id) {
    return await this.userService.findById(id);
  }

  /**
   * Creates a new user
   */
  async createUser(userData) {
    return await this.userService.create(userData);
  }

  // Private helper - low priority for docs
  _validateUserData(data) {
    return data && data.email && data.name;
  }
}

module.exports = UserController;