import { motion } from "framer-motion";
import { ImageWithFallback } from "../figma/ImageWithFallBack";
import { Car, Calculator, Crown } from "lucide-react";

export function FeatureCards() {
  const features = [
    {
      title: "Browse Vehicles",
      description:
        "Explore hundreds of listings directly from Japan.",
      icon: Car,
      link: "/vehicle-discovery",
      image:
        "https://images.unsplash.com/photo-1761119278824-bcb65edd36ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXIlMjBzaG93cm9vbSUyMGVsZWdhbnR8ZW58MXx8fHwxNzYxNzYzNzk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Cost Estimator",
      description:
        "Get real-time import cost estimates including taxes and shipping.",
      icon: Calculator,
      link: "/cost-estimator",
      image:
        "https://images.unsplash.com/photo-1670329949691-f056ce6bb079?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxjdWxhdG9yJTIwbW9uZXklMjBmaW5hbmNlfGVufDF8fHx8MTc2MTc0ODk3OXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      title: "Membership",
      description:
        "Join to unlock premium bidding privileges and insider offers.",
      icon: Crown,
      link: "/membership",
      image:
        "https://images.unsplash.com/photo-1748036667852-3f302a06dc27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWhpY2xlJTIwYXVjdGlvbiUyMGJpZGRpbmd8ZW58MXx8fHwxNzYxNzYzNzk3fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-white mb-4 text-4xl md:text-5xl">
            Your Journey Starts Here
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Experience premium Japanese automotive imports with our
            comprehensive platform
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.a
              key={feature.title}
              href={feature.link}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-xl cursor-pointer"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <ImageWithFallback
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent"></div>
              </div>

              {/* Glass morphism overlay */}
              <div className="relative bg-white/5 backdrop-blur-sm border border-white/10 p-8 h-full min-h-[400px] flex flex-col justify-end transition-all duration-300 group-hover:bg-white/10 group-hover:border-white/20">
                {/* Icon */}
                <div className="mb-6">
                  <div className="w-16 h-16 bg-red-600/20 backdrop-blur-md border border-red-600/30 rounded-lg flex items-center justify-center group-hover:bg-red-600/30 group-hover:shadow-[0_0_20px_rgba(229,9,20,0.3)] transition-all duration-300">
                    <feature.icon className="w-8 h-8 text-red-500" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-white mb-3 text-2xl">{feature.title}</h3>
                <p className="text-gray-300 mb-6">{feature.description}</p>

                {/* Arrow indicator */}
                <div className="flex items-center text-red-500 group-hover:translate-x-2 transition-transform duration-300">
                  <span className="mr-2">Learn More</span>
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
