import { Component } from "react";
import PropTypes from 'prop-types';

import MarvelService from "../../services/MarvelService";
import Spinner from "../spinner/Spinner";
import ErrorMessage from "../errorMessage/ErrorMessage";

import './charList.scss';

class CharList extends Component {

    state = {
        chars: [],
        loading: true, // при первичной загрузке
        error: false,
        newItemLoading: false, // вызывается вручную при вызове onRequest
        offset: 0,
        charEnded: false,
    }

    marvelService = new MarvelService();

    componentDidMount () {
        this.onRequest(); // первчиное построение компонента
    }

    onRequest = (offset) => {
        this.onCharsLoading();
        this.marvelService
            .getAllCharacters(offset)
            .then(this.onCharsLoaded)
            .catch(this.onError);
    }

    updateCharsList = () => {
        this.marvelService
            .getAllCharacters()
            .then(this.onCharsLoaded)
            .catch(this.onError);
    }

    onCharsLoading = () => {
        this.setState({
            newItemLoading: true
        })
    }

    onCharsLoaded = (newChars) => {
        let ended = false;

        if(newChars.length < 9) {
            ended = true;
        }

        this.setState(({chars, offset}) => ( // круглая скобка значит, что мы возвращаем объект. Это тот chars , который был в предыдущем стейте
            {
                chars: [...chars, ...newChars], // тут стейт зависит от предыдущего стейта. К тому, что было, добавляем новые элементы, пришедшие с сервера, немутируя при этом стейт
                loading: false,
                newItemLoading: false,
                offset: offset + 9,
                charEnded: ended
            }
        ))
    }

    onError = () => {
        this.setState({
            error: true,
            loading: false
        })
    }

    itemRefs = [];

    setRef = (ref) => {
        this.itemRefs.push(ref);
    }

    focusOnItem = (id) => {
        this.itemRefs.forEach(ref => ref.classList.remove('char__item_selected'));
        this.itemRefs[id].classList.add('char__item_selected');
        this.itemRefs[id].focus();
    }

    render () {
        const { chars, loading, error, offset, charEnded } = this.state;
        const errorMessage = error ? <ErrorMessage /> : null;
        const spinner = loading ? <Spinner /> : null;

        //класс для выравнивания спиннера или ошибки по центру контейнера
        let centeredClass = 'char__list';

        if(errorMessage || spinner) {
            centeredClass = 'char__list list-centered'
        }

        const charsList = chars.map((char, i) => {
            const {id, name, thumbnail} = char;

            let imgStyle = {'objectFit' : 'cover'};
            if (thumbnail === 'http://i.annihil.us/u/prod/marvel/i/mg/b/40/image_not_available.jpg') {
                imgStyle = {'objectFit' : 'contain'};
            }

            return (
                    <li className="char__item" 
                        tabIndex={0}
                        key={id}
                        ref={this.setRef}
                        onClick={() => {
                            this.props.onCharSelected(id);
                            this.focusOnItem(i); 
                        }}
                    >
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

                <button 
                    className="button button__main button__long"
                    disabled={this.state.newItemLoading}
                    onClick={() => {this.onRequest(offset)}}
                    style={{'display': charEnded ? 'none' : 'block'}}
                    >
                    <div className="inner">load more</div>
                </button>

            </div>
        )
    }
}

CharList.propTypes = {
    onCharSelected: PropTypes.func.isRequired
}


export default CharList;