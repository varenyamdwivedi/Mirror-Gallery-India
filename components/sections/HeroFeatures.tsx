import {
    ShieldCheck,
    Hammer,
    Gem,
    Globe,
} from "lucide-react";

const features = [
    {
        title: "Premium Materials",
        icon: ShieldCheck,
    },
    {
        title: "Handcrafted",
        icon: Hammer,
    },
    {
        title: "Customisation",
        icon: Gem,
    },
    {
        title: "Worldwide Delivery",
        icon: Globe,
    },
];

export default function HeroFeatures() {
    return (
        <div className="mt-14 grid grid-cols-2 gap-10 lg:grid-cols-4">

            {features.map((feature) => {

                const Icon = feature.icon;

                return (
                    <div
                        key={feature.title}
                        className="flex flex-col items-center"
                    >
                        <Icon
                            size={30}
                            className="mb-3 text-[#B8894D]"
                        />

                        <span className="text-center text-xs uppercase tracking-[0.15em]">
                            {feature.title}
                        </span>

                    </div>
                );
            })}

        </div>
    );
}