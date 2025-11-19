import { Component } from "react";
import './charList.scss';
import MarvelService from "../../services/MarvelService";
import Spinner from "../spinner/Spinner";
import ErrorMessage from "../errorMessage/ErrorMessage";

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
            chars: chars,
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

        const charsList = chars.map((char, i) => {
            const {name, thumbnail, homepage} = char;

            return (
                    <li className="char__item" key={i}>
                        <a href={homepage}>
                            <img src={thumbnail} alt="abyss"/>
                            <div className="char__name">{name}</div>
                        </a>
                    </li>            
            )
        });

        return (
            <div className="char__list">
                <ul className="char__grid">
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