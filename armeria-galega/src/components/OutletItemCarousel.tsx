import { useState, useEffect } from "react";

interface OutletItemCarouselProps {
  id: number;
  images: string[];
}

export default function OutletItemCarousel({ id, images }: OutletItemCarouselProps) {
  const [currentPicture, setCurrentPicture] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (images.length === 0) {
    return <p>No images found for product {id}</p>;
  }

  // Close modal on Esc
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Main image display */}
      <div className="w-full flex justify-center">
        <img
          src={images[currentPicture]}
          alt={`Product ${id} image ${currentPicture + 1}`}
          className="max-h-[400px] object-contain rounded-lg shadow-md transition-all duration-300 cursor-zoom-in"
          onClick={() => setIsModalOpen(true)}
        />
      </div>

      {/* Thumbnail carousel */}
      <ul className="w-100 px-2 flex flex-row items-center gap-2 flex-nowrap overflow-x-auto py-2">
        {images.map((url, index) => (
          <li key={index}>
            <img
              src={url}
              alt={`Thumbnail ${index + 1}`}
              className={`h-[80px] w-[80px] object-cover rounded-md cursor-pointer border-2 transition-all duration-200 ${
                index === currentPicture
                  ? "border-blue-500 scale-105"
                  : "border-transparent opacity-70 hover:opacity-100"
              }`}
              onClick={() => setCurrentPicture(index)}
            />
          </li>
        ))}
      </ul>

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-50 cursor-zoom-out"
          onClick={() => setIsModalOpen(false)}
        >
          <img
            src={images[currentPicture]}
            alt={`Zoomed product ${id} image`}
            className="max-h-[90vh] max-w-[90vw] object-contain"
          />
        </div>
      )}
    </div>
  );
}
