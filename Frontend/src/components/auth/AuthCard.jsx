const AuthCard = ({
    title,
    subtitle,
    children,
}) => {
    return (
        <div
            className="
                w-full
                max-w-md
                rounded-2xl
                bg-white
                shadow-2xl
                border border-gray-200
                px-8
                py-10
            "
        >
            {/* Logo */}
            <div className="flex justify-center mb-6">
                <img
                    src="/logo.png"
                    alt="Suresh Garments"
                    className="h-16 w-auto"
                />
            </div>

            {/* Heading */}
            <h2 className="text-3xl font-bold text-center text-[#0D1B2A]">
                {title}
            </h2>

            {/* Subtitle */}
            <p className="mt-2 text-center text-gray-500">
                {subtitle}
            </p>

            {/* Form */}
            <div className="mt-8">
                {children}
            </div>
        </div>
    );
};

export default AuthCard;