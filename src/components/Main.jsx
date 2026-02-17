import { useState } from "react"

export default function Main() {
    // const [formData, setFormData] = useState()
    const [started, setStarted] = useState(true)
    const [language, setLanguage] = useState("")
    const [inputText, setInputText] = useState("")

    function handleSubmit(e){
        e.preventDefault()
        setStarted(false)
    }

    function startOver() {
        setStarted(true)
        setLanguage("")
        setInputText("")
    }


    return (
        <form className="content">
            <h1>{started ? "Text to translate" : "Original Text"}</h1>
            
            <input
                type="text"
                className="box"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Text to translate"
            />
            
            {started ?
                (<h1>Select Language</h1>)
            :
                (<h1>Your Translation</h1>)
            }

            <div className="formBottom">

                {started ?
                    (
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
                    )
                    :
                    (
                        <>
                            <label>
                                <input
                                    type="text"
                                    className="box"
                                    value="output"
                                    readOnly
                                />
                            </label>
                        </>
                    )
                }

            </div>

            <div>
                {started ? 
                    (<button onClick={() => setStarted(false)}>Translate</button>)
                : 
                    (<button type="button" onClick={startOver}>Start Over</button>)
                }
            </div>

     
        </form>
    )
}