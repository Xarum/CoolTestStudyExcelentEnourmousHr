import './Form.css'
export function Form() {
    return (
        <form className='practiceForm'>
            <div className='formItems'>
                <div className='formTitleDiv'><span className='formTitle'>Заявление на практику</span></div>
                <span>ФИО</span>
                <input type="text" value='Матвиенко Александр Юрьевич' readOnly />
                <span>Учебное заведение</span>
                <input type="text" placeholder='Лесная школа №5' />
                <span>Telegram Username</span>
                <input type="text" value='@telegram' readOnly />
                <span>Электронная почта</span>
                <input type="email" value='dermiy@gmail.com' readOnly />
                <span className='acceptTerms'>Продолжая, вы соглашаетесь с <a href='#'>условиями использования</a> и <a href='#'>политикой конфиденциальности</a></span>
                <input className='formSubmitBtn' type='submit' />
            </div>
        </form>
    )
}