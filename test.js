const jwt = require('jsonwebtoken');
const secretKey = 'rahasia'; // Isikan dengan kunci/password key

const user = {
    id: 1,
    username: 'Yulhan Wahyudin'
};

const token = jwt.sign(user, secretKey, { expiresIn: '30s' });
console.log('Token:', token);
