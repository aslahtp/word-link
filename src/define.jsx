import { useSearchParams } from 'react-router'
import { getDefinition, getDefinitionStream, generateAsciiArt } from './services/gemini'
import { useEffect, useState, useMemo } from 'react'

function Define() {
    const [searchParams] = useSearchParams()
    const initialWord = searchParams.get('word')
    const [title, setTitle] = useState(initialWord)
    const [definition, setDefinition] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [asciiArt, setAsciiArt] = useState('')
    const [asciiLoading, setAsciiLoading] = useState(false)

    // Generate random word lengths for loading skeleton
    const loadingSkeleton = useMemo(() => {
        const generateRandomLengths = (count) => {
            const lengths = [55, 60, 65, 70, 75, 80, 85, 90, 95, 100, 110, 120]
            const result = []
            for (let i = 0; i < count; i++) {
                result.push(lengths[Math.floor(Math.random() * lengths.length)])
            }
            return result
        }

        return {
            sentence1: generateRandomLengths(7), // First sentence - 7 words
            sentence2: generateRandomLengths(6), // Second sentence - 6 words
            sentence3: generateRandomLengths(5)  // Third sentence - 5 words
        }
    }, [isLoading]) // Regenerate when loading state changes

    useEffect(() => {
        if (title) {
            // Clean the title by removing punctuation marks and taking only the first word
            const cleanTitle = title
                .replace(/[,.\-!?;:'"()]/g, '') // Remove punctuation
                .trim() // Remove whitespace
                .split(' ')[0] // Take only the first word
                .toLowerCase() // Convert to lowercase for consistency

            setDefinition('')
            setIsLoading(true)
            setAsciiArt('')
            setAsciiLoading(true)

            // Generate ASCII art
            generateAsciiArt(cleanTitle)
                .then((art) => {
                    setAsciiArt(art)
                    setAsciiLoading(false)
                })
                .catch(() => {
                    setAsciiLoading(false)
                })

            getDefinitionStream(cleanTitle, (chunk) => {
                setDefinition(prev => prev + chunk)
            })
                .then(() => {
                    setIsLoading(false)
                })
                .catch((error) => {
                    console.error(error)
                    setIsLoading(false)
                    getDefinition(cleanTitle)
                        .then(setDefinition)
                        .catch(console.error)
                })
        }
    }, [title])

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-6xl elegant-display text-gray-800 mb-4 leading-tight">
                        {title ? title.charAt(0).toUpperCase() + title.slice(1) : 'Word Link'}
                    </h1>
                    <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-indigo-600 mx-auto rounded-full shadow-sm"></div>
                </div>

                {/* ASCII Art */}
                {title && (asciiArt || asciiLoading) && (
                    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-8 mb-6 border border-white/20">
                        <div className="text-center">
                            {asciiLoading ? (
                                <div className="text-gray-400 text-sm">Generating ASCII art...</div>
                            ) : asciiArt ? (
                                <pre className="text-gray-700 font-mono text-sm whitespace-pre leading-tight overflow-x-auto">
                                    {asciiArt}
                                </pre>
                            ) : null}
                        </div>
                    </div>
                )}

                {/* Definition Content */}
                {(definition || isLoading) && (
                    <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-10 mb-8 border border-white/20">
                        <div className="prose prose-lg max-w-none">
                            {definition ? (
                                <p className="text-gray-800 leading-relaxed elegant-serif text-lg">
                                    {definition.split(' ').map((word, index) => {
                                        // Clean the word before setting it as title
                                        const cleanWord = word
                                            .replace(/[,.\-!?;:'"()]/g, '') // Remove punctuation
                                            .trim() // Remove whitespace
                                            .toLowerCase() // Convert to lowercase

                                        return (
                                            <button
                                                key={index}
                                                onClick={() => setTitle(cleanWord)}
                                                className="inline-block hover:bg-blue-100 hover:text-blue-800 px-2 py-1 rounded-lg transition-all duration-200 font-medium hover:shadow-sm"
                                            >
                                                {word}
                                            </button>
                                        )
                                    })}
                                </p>
                            ) : (
                                <div className="space-y-6">
                                    {/* First sentence - longer */}
                                    <div className="flex gap-2 overflow-hidden">
                                        {loadingSkeleton.sentence1.map((width, index) => (
                                            <div
                                                key={index}
                                                className="h-6 bg-gradient-to-r from-blue-200 to-indigo-300 rounded-full animate-pulse flex-shrink-0"
                                                style={{ width: `${width}px` }}
                                            ></div>
                                        ))}
                                    </div>

                                    {/* Second sentence - medium */}
                                    <div className="flex gap-2 overflow-hidden">
                                        {loadingSkeleton.sentence2.map((width, index) => (
                                            <div
                                                key={index}
                                                className="h-6 bg-gradient-to-r from-blue-200 to-indigo-300 rounded-full animate-pulse flex-shrink-0"
                                                style={{ width: `${width}px` }}
                                            ></div>
                                        ))}
                                    </div>

                                    {/* Third sentence - shorter */}
                                    <div className="flex gap-2 overflow-hidden">
                                        {loadingSkeleton.sentence3.map((width, index) => (
                                            <div
                                                key={index}
                                                className="h-6 bg-gradient-to-r from-blue-200 to-indigo-300 rounded-full animate-pulse flex-shrink-0"
                                                style={{ width: `${width}px` }}
                                            ></div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Instructions */}
                {!definition && !isLoading && (
                    <div className="text-center py-16">
                        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-12 max-w-2xl mx-auto border border-white/20">
                            <div className="text-8xl mb-6">📚</div>
                            <h3 className="text-3xl elegant-display text-gray-800 mb-4">Welcome to Word Link</h3>
                            <p className="text-gray-600 elegant-serif text-lg leading-relaxed">
                                Click on any word in the definition to explore its meaning.
                                Start by entering a word in the URL or clicking on a word above.
                            </p>
                        </div>
                    </div>
                )}

                {/* Footer */}
                <div className="text-center mt-16">
                    <p className="text-gray-500 text-sm elegant-serif">
                        Powered by Google Gemini AI • Interactive word exploration
                    </p>
                </div>
            </div>
        </div>
    )
}

export default Define
