export const calculateDuration = (title: string, description: string): number => {
    const totalText = `${title}${description}`
    const wordCount = totalText.length / 3
    const minutes = wordCount / 110
    return Math.ceil(minutes * 60)
}