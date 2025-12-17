module.exports = (req, res, next) => {
    const start = Date.now(); 

    res.on('finish', () => {
        const duration = Date.now() - start; 
        console.log(`[TIME] ${req.method} ${req.url} diselesaikan dalam ${duration}ms`);
    });

    next();
};