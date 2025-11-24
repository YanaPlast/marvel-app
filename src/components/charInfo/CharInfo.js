import { Component} from 'react';
import PropTypes from 'prop-types';

import './charInfo.scss';
import MarvelService from "../../services/MarvelService";
import Spinner from "../spinner/Spinner";
import ErrorMessage from "../errorMessage/ErrorMessage";
import Skeleton from '../skeleton/Skeleton';

class CharInfo extends Component {

    state = {
        char: null,
        loading: false, //так как изначально загрузка не идет, а стоит компонент-заглушка-скелетон
        error: false
    }

    //создаем экземпляр класса
    marvelService = new MarvelService();

    componentDidMount() {
        this.updateChar();
    }

    componentDidUpdate(prevProps, prevState) {
        if(this.props.charId !== prevProps.charId) {
            this.updateChar(); // просто this.updateChar(); мы вызвать не можем, так как тогда запуститься бесконечный цикл изменение стейта - рендер - запуск он апдейт - из неё снова сет стейт и от этого снова рендер и так по кругу
            //если пользователь будет кликать по одному и тому же персонажу, запрос не будет происходить
        }
    }

    //когда в компонент приходит новый пропс, он (компонент) должен перерендериваться. Чтобы отловить этот момент, нужно использовать хук onUpdate


    updateChar = () => {
        const {charId} = this.props;

        if(!charId) {
            return;
        }

        this.onCharLoading();

        this.marvelService
            .getCharacter(charId)
            .then(this.onCharLoaded)
            .catch(this.onError);

        //this.foo.bar = 0;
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

    //отвечает за логику формирования разметки
    render() {
        const {char, loading, error} = this.state;

        const skeleton = char || loading || error ? null : <Skeleton />;
        const errorMessage  = error ? <ErrorMessage /> : null;
        const spinner = loading ? <Spinner /> : null;
        const content = !(loading || error || !char) ? <View char={char}/> : null;
    
        return (
            <div className="char__info">
                {skeleton}
                {errorMessage}
                {spinner}
                {content}
            </div>
        )
    }

    //компонент делим на две части - одна занимается версткой, а другая логикой
}

//формирует разметку
const View = ({char}) => {
    const {name, description, thumbnail, homepage, wiki, comics } = char;

    
    //для правильного позиционирования изображения, когда нет картинки персонажа
    let imgStyle = {'objectFit' : 'cover'};
    if (char.thumbnail === 'http://i.annihil.us/u/prod/marvel/i/mg/b/40/image_not_available.jpg') {
        imgStyle = {'objectFit' : 'contain'};
    }

    return (
        <>
            <div className="char__basics">
                <img src={thumbnail} alt={name} className={imgStyle}/>
                <div>
                    <div className="char__info-name">{name}</div>
                    <div className="char__btns">
                        <a href={homepage} className="button button__main">
                            <div className="inner">homepage</div>
                        </a>
                        <a href={wiki} className="button button__secondary">
                            <div className="inner">Wiki</div>
                        </a>
                    </div>
                </div>
            </div>
            <div className="char__descr">
                {description}
            </div>
            <div className="char__comics">Comics:</div>
            <ul className="char__comics-list">
                {comics.length > 0 ? null : 'There is no comics with this character'}

                {
                    comics.map((item, i) => {

                        if(i > 9) return  null;  // но если оставить так, метод все равно пройдется по всй тысяче комиксов. Колбек функция каждый раз будет останавливаться, натыкаясь на это условие
                        // то есть лучше создавать новый массив, не мутируя исходный

                        return (
                            <li key={i} className="char__comics-item">{/* тут достаточно вставить номер по порядку в качестве key, так как элементы списка сами по себе по отдельности никак не рендерятся */}                                
                                {item}
                            </li>
                        )
                    })
                }
            </ul>
        </>
    )
}

CharInfo.propTypes = {
    charId: PropTypes.number
}

export default CharInfo;