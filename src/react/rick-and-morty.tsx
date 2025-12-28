import { useCallback, useEffect, useState } from "react";
import useDebounce from "./hooks/use-debounce";

type Character = {
    id: number;
    name: string;
};

type ResponseInfo = {
    count: number;
    pages: number;
};

type CharacterCorrectResponse = {
    results: Character[];
    info: ResponseInfo;
};

type CharacterErrorResponse = {
    error: string;
};

type CharactersResponse = CharacterCorrectResponse | CharacterErrorResponse;

async function getUser(userId: string) {
    const response = await fetch("/user-info" + userId);
    return await response.json();
}

const debounce = (callback, delay: number) => {
    let timeoutId: number | undefined;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
            timeoutId = undefined;
            callback(...args);
        }, delay);
    };
};

const getCharacters = (name: string, page: number = 1) => {
    return fetch(`https://rickandmortyapi.com/api/character?name=${name}&page=${page}`).then((response) => {
        console.log("before json");
        return response.json();
    });
};

const RickAndMorty = () => {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [page, setPage] = useState<number>(1);
    const [name, setName] = useState<string>("");
    const [maxPages, setMaxPages] = useState(1);

    const debouncedName = useDebounce(name);

    useEffect(() => {
        if (!debouncedName) {
            setCharacters([]);
            return;
        }
        setLoading(true);
        getCharacters(debouncedName, page)
            .then((result) => {
                setCharacters(result.results);
            })
            .catch((error) => {
                console.log("error 2");
                setError(error);
            })
            .finally(() => {
                setLoading(false);
            });
    }, [debouncedName, page]);
    const fetchCharacters = (name, page) => {
        setLoading(true);
        getCharacters(name, page)
            .then((result: CharactersResponse) => {
                console.log(result);
                if ("error" in result) throw new Error(result.error);
                setError("");
                setCharacters(result.results);
                setMaxPages(result.info.pages);
            })
            .catch((error) => {
                setCharacters([]);
                setError(error.message);
            })
            .finally(() => {
                setLoading(false);
            });
    };
    // const debouncedFetch = useCallback(debounce(fetchCharacters, 500), []);

    // useEffect(() => {
    //     debouncedFetch(name, page);
    // }, [name, page]);

    const handleChange = (e) => setName(e.target.value);

    const handlePrevious = () => {
        if (page > 1) {
            setPage((page) => page - 1);
        }
    };

    const handleNext = () => {
        if (page < maxPages) {
            setPage((page) => page + 1);
        }
    };

    return (
        <div>
            <input type="text" value={name} onChange={handleChange} />
            {loading && <p>Loading...</p>}
            {error && <div>{error}</div>}
            {characters?.length > 0 && (
                <ul>
                    {characters.map((character: Character) => (
                        <li key={character.id}>{character.name}</li>
                    ))}
                </ul>
            )}
            <div>
                <button disabled={page === 1} onClick={handlePrevious}>
                    Previous
                </button>
                <button disabled={page === maxPages} onClick={handleNext}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default RickAndMorty;
