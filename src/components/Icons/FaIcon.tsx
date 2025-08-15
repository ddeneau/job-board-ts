import { IconContext } from "react-icons";
import * as FaIcons from "react-icons/fa";

interface FaIconProps {
    iconName: string;
    color?: string;
    size?: string;
}

function FaIcon({ iconName, color = "blue", size = "5%" }: FaIconProps) {
    // Find the icon component
    const IconComponent = FaIcons[iconName as keyof typeof FaIcons];

    if (!IconComponent) {
        console.warn(`Icon "${iconName}" not found. Falling back to FaHome.`);
        return (
            <IconContext.Provider value={{ color, size }}>
                <div className="flex justify-center align-center size-full pb-6">
                    <FaIcons.FaHome />
                </div>
            </IconContext.Provider>
        );
    }

    return (
        <IconContext.Provider value={{ color, size }}>
            <div className="flex justify-center align-center size-full pb-6">
                <IconComponent />
            </div>
        </IconContext.Provider>
    );
}

export default FaIcon;