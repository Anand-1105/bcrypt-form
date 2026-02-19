const bcrypt = require('bcrypt');
const saltRounds = 10;

const hashPassword = async (req, res, next) => {
    try {
        if (!req.body.password) {
            return res.status(400).send('Password is required');
        }
        const hashedPassword = await bcrypt.hash(req.body.password, saltRounds);
        req.body.hashedPassword = hashedPassword;
        next();
    } catch (err) {
        console.error(err);
        res.status(500).send('Error hashing password');
    }
};

module.exports = hashPassword;
