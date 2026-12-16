import { type FC, useEffect } from 'react'
import { Button } from 'react-bootstrap'
import { useNavigate } from "react-router-dom";

import { ROUTES } from "../../Routes"

import './authPage.css'

import { useDispatch, useSelector } from "react-redux";
import { login, setLogin, setPass, restart } from "../../slices/usersSlice";

import { type AppDispatch, type RootState } from "../../store.ts"

const AuthPage: FC = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();

    const { authError } = useSelector((state: RootState) => state.curUser); // получение данных из стора

    useEffect(() => {
        dispatch(restart())
    }, [dispatch])

    const handleLoginButtonClick = () => {
        dispatch(login()).finally(() => navigate(ROUTES.TILE))
    };

    const handleRegisterButtonClick = () => {
        
    };

    return (
        <div className="retard">
            <div className="pageLabel">Вход в систему</div>
            <div className="loginInputsContainer">
                <input name="login" className="inputTextField" placeholder="Логин" onChange={(event) => dispatch(setLogin(event.target.value))} />
                <input name="password" className="inputTextField" placeholder="Пароль" onChange={(event) => dispatch(setPass(event.target.value))} />
            </div>
            <div className="loginControls">
                <Button className="submitButton" onClick={handleLoginButtonClick}>Войти</Button>
                <Button className="submitButton" onClick={handleRegisterButtonClick}>Регистрация</Button>
            </div>
            <div className="errorLabel" hidden={!authError}>Неверный логин или пароль</div>
        </div>
    )
}

export default AuthPage