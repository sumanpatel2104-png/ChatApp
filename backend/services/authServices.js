const bcrypt = require("bcryptjs");
const User = require("../models/Users");

// check user
async function findUser(email) {
  return await User.findOne({ where: { email } });
}

// create user
async function createUser(email, password) {
  const hash = await bcrypt.hash(password, 10);

  return await User.create({
    email,
    password: hash,
  });
}
async function findUserByEmail(email) {
  return await User.findOne({ where: { email } });
}



module.exports = {
  findUser,
  createUser,
 findUserByEmail

};