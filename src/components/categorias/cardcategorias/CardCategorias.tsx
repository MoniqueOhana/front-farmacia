import { Link } from 'react-router-dom'

function CardCategorias() {
    return (
        <div className='border flex flex-col rounded-2xl overflow-hidden justify-between'>
            <header className='py-2 px-6  bg-[#4F772D]  text-white font-bold text-2xl'>
                Categoria
            </header>
            <p className='p-8 text-3xl bg-slate-200 h-full'>Descrição</p>
            <p className='p-8 text-3xl bg-slate-200 h-full'>Nome</p>
            
            <div className="flex">
                <Link to='' 
                    className='w-full text-slate-100 bg-[#aec775] hover:bg-[#4F772D] 
                        flex items-center justify-center py-2'>
                    <button>Editar</button>
                </Link>

                <Link to='' className='text-slate-100 bg-[#F19A3E] hover:bg-[#BF1A2F] w-full 
                    flex items-center justify-center'>
                    <button>Deletar</button>
                </Link>
            </div>

        </div>
    )
}

export default CardCategorias