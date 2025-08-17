import { Eye, Heart, MessageCircle } from "lucide-react";

interface MountainContainerProps {
  colorScheme: "green" | "red" | "yellow";
  views: number;
  likes: number;
  reviews: number;
}

export function MountainContainer({ colorScheme, views, likes, reviews }: MountainContainerProps) {
  const getColorClasses = () => {
    switch (colorScheme) {
      case "green":
        return {
          h3Text: "text-mountain-green",
          statsBg: "bg-mountain-green",
          statsText: "text-mountain-green-foreground"
        };
      case "red":
        return {
          h3Text: "text-mountain-red",
          statsBg: "bg-mountain-red",
          statsText: "text-mountain-red-foreground"
        };
      case "yellow":
        return {
          h3Text: "text-mountain-yellow",
          statsBg: "bg-mountain-yellow",
          statsText: "text-mountain-yellow-foreground"
        };
    }
  };

  const colors = getColorClasses();

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Mountain Image Section */}
      <div className="flex-1 relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/210243/pexels-photo-210243.jpeg"
          alt="Breathtaking mountain landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
      </div>

      {/* Content Section */}
      <div className="flex-1 p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white">
        <div className="max-w-4xl mx-auto w-full">
          <div className="inline-block px-4 py-2 bg-gray-100 rounded-full mb-6">
            <h3 className={`text-sm font-medium ${colors.h3Text}`}>4 days ago</h3>
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Mountains
          </h2>
          
          <p className="text-sm md:text-base text-gray-600 mb-8 max-w-3xl leading-relaxed">
            Experience the majestic beauty of towering peaks that pierce the sky. 
            These ancient giants have stood for millennia, witnessing the passage 
            of time and serving as silent guardians of our planet's most precious 
            landscapes. From snow-capped summits to rolling foothills, every 
            mountain tells a story of geological wonder and natural splendor.
          </p>
        </div>
      </div>

      {/* Stats Section with colored background */}
      <div className={`p-4 md:p-6 lg:p-8 ${colors.statsBg}`}>
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-2">
            {/* Views */}
            <div className="text-center px-2 border-r border-white border-opacity-30">
              <div className="flex flex-col items-center mb-2">
                <Eye className={`h-5 w-5 md:h-6 md:w-6 ${colors.statsText} mb-1`} />
                <span className={`text-lg md:text-xl lg:text-2xl font-bold ${colors.statsText}`}>
                  {views.toLocaleString()}
                </span>
              </div>
              <p className={`${colors.statsText} text-xs uppercase tracking-wide`}>Views</p>
            </div>

            {/* Likes */}
            <div className="text-center px-2 border-r border-white border-opacity-30">
              <div className="flex flex-col items-center mb-2">
                <Heart className={`h-5 w-5 md:h-6 md:w-6 ${colors.statsText} mb-1`} />
                <span className={`text-lg md:text-xl lg:text-2xl font-bold ${colors.statsText}`}>
                  {likes.toLocaleString()}
                </span>
              </div>
              <p className={`${colors.statsText} text-xs uppercase tracking-wide`}>Likes</p>
            </div>

            {/* Reviews */}
            <div className="text-center px-2">
              <div className="flex flex-col items-center mb-2">
                <MessageCircle className={`h-5 w-5 md:h-6 md:w-6 ${colors.statsText} mb-1`} />
                <span className={`text-lg md:text-xl lg:text-2xl font-bold ${colors.statsText}`}>
                  {reviews.toLocaleString()}
                </span>
              </div>
              <p className={`${colors.statsText} text-xs uppercase tracking-wide`}>Reviews</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
