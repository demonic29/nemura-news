import { useState, useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/app/lib/firebase/firebase";
import { VOICES } from "@/app/lib/voices";

export const useAuth = () => {
    const [selectedSpeaker, setSelectedSpeaker] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (user) => {
        if (!user) {
            setError("ユーザーが見つかりません");
            setLoading(false);
            return;
        }

        try {
            const userDocRef = doc(db, "users", user.uid);
            const userDoc = await getDoc(userDocRef);

            let speaker = VOICES[0].speaker; // Default

            if (userDoc.exists()) {
            const userData = userDoc.data();
            const userVoiceId =
                userData.aiVoice || userData.voice || userData.selectedVoice;
            const matchedVoice = VOICES.find((voice) => voice.id === userVoiceId);

            if (matchedVoice) {
                speaker = matchedVoice.speaker;
                console.log("Voice loaded from Firebase:", matchedVoice.label);
            } else {
                console.warn("No matching voice found, using default");
            }
            }

            setSelectedSpeaker(speaker);
        } catch (err) {
            console.error("Error fetching user voice preference:", err);
            setSelectedSpeaker(VOICES[0].speaker);
        } finally {
            setLoading(false);
        }
        });

        return () => unsubscribe();
    }, []);

    return { selectedSpeaker, loading, error };
};
