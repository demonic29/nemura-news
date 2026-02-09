
import { useState, useEffect } from 'react'
import { supabase } from '../services/supabase'
import { HatenaNews, AudioLoadingState } from '../types/hatena'

const MAX_NEWS_ITEMS = 3

export const useNewsCache = (selectedSpeaker: string | null) => {
    const [newsItems, setNewsItems] = useState<HatenaNews[]>([])
    const [audioUrls, setAudioUrls] = useState<Record<string, string>>({})
    const [audioLoadingStates, setAudioLoadingStates] = useState<AudioLoadingState>({})
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!selectedSpeaker) {
        return
        }

        const fetchNewsFromCache = async () => {
        if (!supabase) {
            setError('データベース接続エラー')
            setLoading(false)
            return
        }

        try {
            setLoading(true)
            setError(null)

            const { data: cachedNews, error: fetchError } = await supabase
            .from('news_audio_cache')
            .select('*')
            .eq('speaker', selectedSpeaker)
            .order('created_at', { ascending: false })
            .limit(MAX_NEWS_ITEMS)

            if (fetchError) {
            console.error('Error fetching from cache:', fetchError)
            setError('ニュースの取得に失敗しました')
            setLoading(false)
            return
            }

            if (!cachedNews || cachedNews.length === 0) {
            setError('このキャラクターのニュースがまだありません')
            setLoading(false)
            return
            }

            // Transform cache data
            const newsData: HatenaNews[] = cachedNews.map(item => ({
            id: item.news_id,
            title: item.title,
            description: item.description,
            }))

            // Set audio URLs and states
            const urls: Record<string, string> = {}
            const states: AudioLoadingState = {}

            cachedNews.forEach(item => {
            urls[item.news_id] = item.audio_url
            states[item.news_id] = 'ready'
            })

            setNewsItems(newsData)
            setAudioUrls(urls)
            setAudioLoadingStates(states)

            console.log(`Loaded ${newsData.length} cached news items for speaker: ${selectedSpeaker}`)
        } catch (err) {
            console.error('Error fetching news from cache:', err)
            setError('ニュースの取得に失敗しました')
        } finally {
            setLoading(false)
        }
        }

        fetchNewsFromCache()
    }, [selectedSpeaker])

    return {
        newsItems,
        audioUrls,
        audioLoadingStates,
        loading,
        error,
    }
}