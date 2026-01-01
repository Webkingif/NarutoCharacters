import Character from "./Character.js"
import { useState, useEffect } from "react";

function List() {
    const [loading, setLoading] = useState(true);
    const [characters, setCharacters] = useState([]);

    useEffect(() => {
        async function fetchData() {

            const data = await fetch("https://dattebayo-api.onrender.com/characters?page=1&limit=200")
            const results = await data.json()
            setCharacters(results.characters);
            setLoading(false);
        }
        fetchData();
    }, [characters.length])

    return (
        <div>
            <h2>Characters</h2>
            <div className="row">
                {loading ? <div>Loading ...</div> : (
                    characters.map((character) => (

                        <Character
                            key={character.id}
                            name={character.name}
                            jutsu={character.jutsu.slice(0, 10)}

                            image={character.images[0]}
                        />
                    ))
                )}
            </div>

        </div>

    )
}

export default List;