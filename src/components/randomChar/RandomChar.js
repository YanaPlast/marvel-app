import { Component } from "react";

import './randomChar.scss';
import mjolnir from '../../resources/img/mjolnir.png';
import MarvelService from "../../services/MarvelService";
import Spinner from "../spinner/Spinner";
import ErrorMessage from "../errorMessage/ErrorMessage";

class RandomChar extends Component {

    state = {
        char: {},
        loading: true,
        error: false
    }

    //создаем экземпляр класса
    marvelService = new MarvelService();

    componentDidMount () {
        this.updateChar(); // первчиное построение компонента
        this.timerId = setInterval(this.updateChar, 10000);
    }

    componentWillUnmount () {
        clearInterval(this.timerId);
    }

    // Метод на время загрузки персонажа
    onCharLoading = () => {
        this.setState({
            loading: true
        });
    }

    // Метод когда данные по персонажу получены
    onCharLoaded = (char) => {
        this.setState({
            char: char,  // или сокращенно было бы this.setState({char}), просто char;
            loading: false
        });
    }
    
    // Метод на случай ошибки
    onError = () => {
        this.setState({
            error: true,
            loading: false
        })
    }

    updateChar = () => {
        const id = Math.floor(Math.random() * 20) + 1;
        // чтобы предать диапазон - пишем например Math.floor(Math.random() * (999 - 555)) + 1;

        this.onCharLoading();

        this.marvelService
            .getCharacter(id)
            .then(res => {
                this.onCharLoaded(res) // колбек-функция по формированию стейта. Зависимости от предыдущего стейта нет => просто раскрываем объект и формируем его
                //или сокращенная запись then.onCharKoaded(this.onCharLoaded) - то есть передачу аргумента можно даже не прописывать. Он автоматичсески передастся
            })
            .catch(this.onError); //объект ошибки передается здесь автоматически
    }

    render () {
        const {char, loading, error} = this.state;
        const errorMessage  = error ? <ErrorMessage /> : null;
        const spinner = loading ? <Spinner /> : null;
        const content = !(loading || error) ? <View char={char}/> : null;

        /*
        if(loading) {
            return <Spinner/> // и так как тут return, то код дальше не отображается и компонент не отображается. Тут это условный рендеринг
            //условие видоизменено и перенесено ниже
        }
        */

        return (
            <div className="randomchar">

                {errorMessage}
                {spinner}
                {content}

                <div className="randomchar__static">
                    <p className="randomchar__title">
                        Random character for today!<br/>
                        Do you want to get to know him better?
                    </p>
                    <p className="randomchar__title">
                        Or choose another one
                    </p>
                    <button className="button button__main">
                        <div className="inner" onClick={this.updateChar}>try it</div>
                    </button>
                    <img src={mjolnir} alt="mjolnir" className="randomchar__decoration"/>
                </div>

            </div>
        )
    }
}

//простой рендерящий компонент без логики
const View = ({char}) => {

    const {name, description, thumbnail, homepage, wiki} = char;
    
    const descript = description ? 
        description.length > 120 ?
            description.slice(0, 120) + '...' : description                 
        : 'Про этого персонажа нет краткой информации'

    //для правильного позиционирования изображения, когда нет картинки персонажа
    let imgStyle = {'objectFit' : 'cover'};
    if (char.thumbnail === 'http://i.annihil.us/u/prod/marvel/i/mg/b/40/image_not_available.jpg') {
        imgStyle = {'objectFit' : 'contain'};
    }

    return (
        <div className="randomchar__block">
            <img src={thumbnail} alt="Random character" className="randomchar__img" style={imgStyle}/>
            <div className="randomchar__info">
                <p className="randomchar__name">{name}</p>
                <p className="randomchar__descr">
                    {descript}
                </p>
                <div className="randomchar__btns">
                    <a href={homepage} className="button button__main">
                        <div className="inner">homepage</div>
                    </a>
                    <a href={wiki} className="button button__secondary">
                        <div className="inner">Wiki</div>
                    </a>
                </div>
            </div>
        </div>
    )

}

export default RandomChar;