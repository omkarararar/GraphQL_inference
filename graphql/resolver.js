const User = require('../models/user');

const root = {
  getUsers: async () => {
    const users = await User.find();
    return users.map(user => ({ id: user._id.toString(), name: user.name, email: user.email }));
  },

  createUser: async ({ name, email }) => {
    const user = await User.create({ name, email });
    return { id: user._id.toString(), name: user.name, email: user.email };
  },

  updateUser: async ({ id, name, email }) => {
    const updates = {};
    if (typeof name !== 'undefined') updates.name = name;
    if (typeof email !== 'undefined') updates.email = email;
    const user = await User.findByIdAndUpdate(id, updates, { new: true });
    if (!user) throw new Error('user not found');
    return { id: user._id.toString(), name: user.name, email: user.email };
  },

  deleteUser: async ({ id }) => {
    const user = await User.findByIdAndDelete(id);
    if (!user) throw new Error('user not found');
    return 'user deleted';
  }
};

module.exports = root;