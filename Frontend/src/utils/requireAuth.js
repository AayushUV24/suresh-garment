const requireAuth = async ({ user, openLogin, callback }) => {
    if (!user) {
        openLogin();
        return;
    }

    await callback();
};

export default requireAuth;