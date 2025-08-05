import logo from '../../assets/img/farmadev.png';

function Home() {
    return (
        <>
            <div className="w-screen flex justify-center">
                <div>
                    <div className="max-w-7xl flex flex-col items-center">
                        <h1>FarmaDev</h1>
                        <p>Cuidados fullstack para sua saúde </p>
                    </div>

                    
                    <div className="max-w-7xl flex flex-col items-center">
                        <img
                            src={logo}
                            alt="Logotipo da FarmaDev"
                            width="450px"
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home