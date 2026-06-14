import type { ReactNode } from "react";

type FeatureCardProps = {
  image: ReactNode;
  title: string;
  description: string;
};

export function FeatureCard({ image, title, description }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-6 group">
      <div className="aspect-[4/3] bg-gray-100 rounded-xl overflow-hidden relative shadow-inner">
        {image}
      </div>
      <div>
        <h3 className="text-xl font-medium mb-3 text-gray-900">{title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
