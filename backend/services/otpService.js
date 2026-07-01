const redis = require("../config/redis");


// generate OTP
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// store OTP
async function storeOTP(email, otp) {
  await redis.set(`otp:${email}`, otp, "EX", 300); // 5 min
}

// get OTP
async function getOTP(email) {
  return await redis.get(`otp:${email}`);
}

// delete OTP
async function deleteOTP(email) {
  return await redis.del(`otp:${email}`);
}

module.exports = {
  generateOTP,
  storeOTP,
  getOTP,
  deleteOTP,
};