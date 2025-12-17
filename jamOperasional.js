module.exports = (req, res, next) => {
    const sekarang = new Date();
    const jam = sekarang.getHours();

    console.log(`[DEBUG] Jam saat ini: ${jam}`);

    if (jam < 8 || jam >= 18) {
        console.log("[DEBUG] Akses ditolak karena di luar jam operasional");
        return res.status(403).json({
            message: "Akses ditolak. API hanya tersedia pukul 08.00 - 18.00."
        });
    }

    next();
};