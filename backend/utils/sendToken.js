export default (user, statusCode, res) => {
    const token = user.getJwtToken();

    res.cookie("token", token, {
        httpOnly: true,
        secure: false,       // localhost
        sameSite: "lax",
        path: "/",           // important
    });

    // 🔥 force header flush
    res.setHeader("Access-Control-Allow-Credentials", "true");

    res.status(statusCode).json({
        success: true,
        token,
    });
};