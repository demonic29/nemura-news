export type HatenaNews = {
    title: string;
    description: string;
    url?: string;
    id: string;
    className?: string;
};

export type AudioLoadingState = {
    [newsId: string]: 'idle' | 'loading' | 'ready' | 'error'
}

// Supabase types
export type NewsAudioCache = {
    id: string
    news_id: string
    title: string
    description: string
    audio_url: string
    speaker: string
    created_at: string
    updated_at: string
}