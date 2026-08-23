// POST /api/contact
exports.sendContactMessage = async (req, res, next) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({ success: false, message: "Name, email and message are required" });
        }

        // In a real app, you'd send an email here or save to DB
        console.log(`Contact message from ${name} (${email}): ${subject} - ${message}`);

        res.status(200).json({
            success: true,
            message: "Thank you for your message. We will get back to you soon!"
        });
    } catch (error) {
        next(error);
    }
};
