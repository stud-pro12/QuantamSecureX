const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  publicKey: { type: String }, // For Kyber public key
  privateKey: { type: String }, // For Kyber private key
});

module.exports = mongoose.model('User', userSchema);