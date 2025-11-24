class MarvelService {   // не наследуем класс компонента из реакта, так как это чисто нативный js и не требует jsx
    
    _apiBase = 'https://marvel-server-zeta.vercel.app/'; // начало названия свойства с нижнего подчеркивания говорит о том, что его значение менять запрещено
    _apiKey = 'apikey=d4eecb0c66dedbfae4eab45d312fc1df';
    _baseOffset = 0;

    getResource = async (url) => {
        let res = await fetch(url);

        if(!res.ok) {
            throw new Error(`Could not fetch ${url}, status: ${res.status}`)
        }

        return await res.json();
    }

    getAllCharacters = async (offset = this._baseOffset) => {
        console.log('offset in services', offset);
        const res = await this.getResource(`${this._apiBase}characters?limit=9&offset=${offset}&${this._apiKey}`);
        return res.data.results.map(this._transformCharacter) // в итоге здесь сформируется массив с объектами
    }

    getCharacter = async (id) => {
        const res = await this.getResource(`${this._apiBase}characters/${id}?${this._apiKey}`); // этот результат мы получим не сразу, так как функция асинхронная
        return this._transformCharacter(res.data.results[0]); // возвращаем уже трансформирвованный объект - только с теми данными, которые нам нужны
    }

    _transformCharacter = (char) => { // максимально не менять эту функцию!!!
        // когда из апи получаем данные и не все нам нужны, мы их трансформируем . То есть получаем объект (огромный) и возвращаем объект (то, что нам нужно)
        return {
            id: char.id,
            name: char.name,
            description: char.description,
            thumbnail: char.thumbnail.path + '.' + char.thumbnail.extension,
            homepage: char.urls[0].url,
            wiki: char.urls[1].url,
            comics: char.comics.items
        }
    }
}   


export default MarvelService;
