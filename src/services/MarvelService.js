class MarvelService {   // не наследуем класс компонента из реакта, так как это чисто нативный js и не требует jsx
    
    _apiBase = 'https://marvel-server-zeta.vercel.app/'; // начало названия свойства с нижнего подчеркивания говорит о том, что его значение менять запрещено
    _apiKey = 'apikey=d4eecb0c66dedbfae4eab45d312fc1df';

    getResource = async (url) => {
        let res = await fetch(url);

        if(!res.ok) {
            throw new Error(`Could not fetch ${url}, status: ${res.status}`)
        }

        return await res.json();
    }

    getAllCharacters = () => {
        return this.getResource(`${this._apiBase}characters?limit=9&${this._apiKey}`);
    }

    getCharacter = (id) => {
        return this.getResource(`${this._apiBase}characters/${id}?${this._apiKey}`);
    }
}   


export default MarvelService;
