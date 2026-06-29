import { ReactNode } from "react";

interface CardBodyProps {
    children: ReactNode;
}

export default function CardBody({
    children,
}: CardBodyProps) {
    return (
        <div className="p-6">
            {children}
        </div>
    );
}