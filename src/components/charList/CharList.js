import { Component } from "react";
import MarvelService from "../../services/MarvelService";
import Spinner from "../spinner/Spinner";
import ErrorMessage from "../errorMessage/ErrorMessage";

import './charList.scss';

class CharList extends Component {

    state = {
        chars: [],
        loading: true,
        error: false
    }

    marvelService = new MarvelService();

    componentDidMount () {
        this.updateCharsList(); // первчиное построение компонента
    }

    updateCharsList = () => {
        this.marvelService
            .getAllCharacters()
            .then(this.onCharsLoaded)
            .catch(this.onError);
    }

    onCharsLoaded = (chars) => {
        this.setState({
            chars,
            loading: false
        })
    }

    onError = () => {
        this.setState({
            error: true,
            loading: false
        })
    }

    render () {
        const { chars, loading, error } = this.state;
        const errorMessage = error ? <ErrorMessage /> : null;
        const spinner = loading ? <Spinner /> : null;

        //класс для выравнивания спиннера или ошибки по центру контейнера
        let centeredClass = 'char__list';

        if(errorMessage || spinner) {
            centeredClass = 'char__list list-centered'
        }

        const charsList = chars.map((char) => {
            const {id, name, thumbnail} = char;

            let imgStyle = {'objectFit' : 'cover'};
            if (thumbnail === 'http://i.annihil.us/u/prod/marvel/i/mg/b/40/image_not_available.jpg') {
                imgStyle = {'objectFit' : 'contain'};
            }

            return (
                    <li className="char__item" 
                        key={id}
                        onClick={() => this.props.onCharSelected(id)}>
                        <img src={thumbnail} alt={name} style={imgStyle}/>
                        <div className="char__name">{name}</div>
                    </li>            
            )
        });

        return (
            <div className={centeredClass}>
                <ul className="char__grid" >
                    { spinner }
                    { errorMessage }
                    { charsList }
                </ul>

                <button className="button button__main button__long">
                    <div className="inner">load more</div>
                </button>

            </div>
        )
    }

}

export default CharList;