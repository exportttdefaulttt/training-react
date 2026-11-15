import Statistics from '@/components/Statistics';

import './Header.scss';

const Header = () => {
    
    return (
        <header className="header">
            <div className="header__content">
                <div className="header__info">
                    <p className="header__subtitle">
                        Company N
                    </p>
                    <h1 className="header__title">
                        Учет сотрудников
                    </h1>
                    <p className="header__description">
                        Управление сотрудниками, заработной платой и премиями
                    </p>
                </div>
                <Statistics />
            </div>
        </header>
    );
};

export default Header;