import { useState } from "react"

export default function Main() {
    // const [formData, setFormData] = useState()
    const [started, setStarted] = useState(true)
    const [language, setLanguage] = useState("")
    const [inputText, setInputText] = useState("")
    const [outputText, setOutputText] = useState("")
    const [loading, setLoading] = useState(false)

     async function handleTranslate() {
        if (!inputText || !language) return
        setLoading(true)
        try {
            const response = await fetch("http://localhost:5000/translate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    text: inputText,
                    language: language
                })
            })
            
            const data = await response.json()
            setOutputText(data.translation)
            setStarted(false)
        } catch(err) {
            console.error("Translation failed", err)
            setOutputText("Error: Could not translate")
        } finally {
            setLoading(false)
        }
    }

    function startOver() {
        setStarted(true)
        setLanguage("")
        setInputText("")
    }

    return (
        <form className="content" onSubmit={(e) => e.preventDefault()}>
            <h1>{started ? "Text to translate" : "Original Text"}</h1>
            
            <input
                type="text"
                className="box"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Text to translate"
                readOnly={!started}
            />
            
            {started ? <h1>Select Language</h1> : <h1>Your Translation</h1>}

            <div className="formBottom">
                {started && (
                        <>   
                            <label>
                                <input
                                    type="radio"
                                    className="langInput"
                                    name="language"
                                    value="French"
                                    checked={language === "French"}
                                    onChange={(e) => setLanguage(e.target.value)}
                                />
                                French
                            </label>
                        
                            <label>
                                <input
                                    type="radio"
                                    className="langInput"
                                    name="language"
                                    value="Spanish"
                                    checked={language === "Spanish"}
                                    onChange={(e) => setLanguage(e.target.value)}
                                />
                                Spanish
                            </label>
                        
                            <label>
                                <input
                                    type="radio"
                                    className="langInput"
                                    name="language"
                                    value="Japanese"
                                    checked={language === "Japanese"}
                                    onChange={(e) => setLanguage(e.target.value)}
                                />
                                Japanese
                            </label>
                        </>
                    )}
    
                {!started && (
                        <>   
                           <label>
                                <input
                                    type="text"
                                    className="box"
                                    value={outputText}
                                    readOnly
                                />
                            </label>
                        </>
                    )}
            </div>

            <div>
                {started ? 
                    (<button type="button" onClick={handleTranslate} disabled={!inputText || !language || loading}>{loading ? "Translating..." : "Translate"}</button>)
                : 
                    (<button type="button" onClick={startOver}>Start Over</button>)
                }
            </div>

        </form>
    )
}