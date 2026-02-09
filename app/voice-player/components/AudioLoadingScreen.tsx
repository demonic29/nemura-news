import React from 'react'
import Wave from '@/assets/graphics/wave.svg'
import NavigationHeader from '@/components/NavigationHeader'
import { LoadingSpinner } from './LoadingSpinner'

interface AudioLoadingScreenProps {
    message: string
}

export const AudioLoadingScreen: React.FC<AudioLoadingScreenProps> = ({ message }) => {
    return (
        <main
            className="h-screen w-full relative flex flex-col overflow-hidden pt-[54px]"
            style={{ backgroundImage: 'linear-gradient(to bottom, #00040a, #003569, #004E9A)' }}
        >
            <NavigationHeader className="px-6" />

            <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                    <div className="mb-4">
                        <LoadingSpinner />
                    </div>
                    <p className="text-white text-xl">{message}</p>
                </div>
            </div>

            <div className="absolute bottom-0 left-0 w-full z-0 pointer-events-none">
                <Wave className="w-full h-auto" />
            </div>
        </main>
    )
}