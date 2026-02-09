import { useState, useEffect } from "react";

export const useAudioPlayer = (
    newsItems: any[],
    audioUrls: Record<string, string>,
    audioLoadingStates: Record<string, string>,
    ) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    // Auto-play when audio is ready
    useEffect(() => {
        const newsId = newsItems[currentIndex]?.id;
        if (!newsId) return;

        if (audioUrls[newsId] && audioLoadingStates[newsId] === "ready") {
        setIsPlaying(true);
        }
    }, [currentIndex, audioUrls, audioLoadingStates, newsItems]);

    const handleNext = () => {
        if (currentIndex < newsItems.length - 1) {
        setIsPlaying(false);
        setCurrentIndex((prev) => prev + 1);
        setIsPlaying(true);
        } else {
        setIsPlaying(false);
        }
    };

    const handlePrev = () => {
        if (currentIndex > 0) {
        setIsPlaying(false);
        setCurrentIndex((prev) => prev - 1);
        setIsPlaying(true);
        }
    };

    const hasNext = currentIndex < newsItems.length - 1;
    const hasPrev = currentIndex > 0;

    return {
        currentIndex,
        isPlaying,
        setIsPlaying,
        handleNext,
        handlePrev,
        hasNext,
        hasPrev,
    };
};
