import { Navigate } from "react-router-dom";

import { useAuthStore } from "@/app/store/authStore";

interface Props {
children: React.ReactNode;
roles: string[];
}

export default function RoleRoute({children, roles}: Props)
{
    const user = useAuthStore(
        (state) => state.user
    );

    if (!user) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    if (
        !roles.includes(
            user.role.name
        )
    ) {
        return (
            <Navigate
                to="/login"
                replace
            />
        );
    }

    return <>{children}</>;

}
