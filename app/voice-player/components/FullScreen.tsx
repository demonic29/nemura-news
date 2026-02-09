export const FullScreen = ({ message, error }: { message: string; error?: boolean }) => {
    return (
        <main className="h-screen flex items-center justify-center text-xl text-white bg-gradient-to-b from-[#00040a] via-[#003569] to-[#004E9A]">
            <span className={error ? "text-red-300" : ""}>{message}</span>
        </main>
    )
}
