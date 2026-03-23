const User = require('../models/user');

const isVerified = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (!user.isVerified) {
            return res.status(403).json({ 
                message: "Please verify your email before accessing this resource" 
            });
        }

        next();
    } catch (error) {
        console.error('Verification middleware error:', error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

const isAdmin = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (user.role !== 'admin') {
            return res.status(403).json({ message: "Access denied. Admin only." });
        }

        next();
    } catch (error) {
        console.error('Admin middleware error:', error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

module.exports = {
    isVerified,
    isAdmin
};