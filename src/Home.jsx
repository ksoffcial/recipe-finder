import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = ({name,setName}) => {
    const navigate = useNavigate()
    const [sdata, setSdata] = useState('')
    
    
    
    const [recipe, setRecipe] = useState([])

    useEffect(() => {
        async function fetchdata() {
            const recipeData = await fetch("https://dummyjson.com/recipes");
            const finalData = await recipeData.json()
            setRecipe(finalData.recipes)
        }
        fetchdata()
    }, [])

    async function getData(e) {
        e.preventDefault();
        const recipeData = await fetch(`https://dummyjson.com/recipes/search?q=${sdata}`);
        const finalData = await recipeData.json();
        const finalRecipe = finalData.recipes;
        setRecipe(finalRecipe)
        console.log(finalRecipe)
    }

    function handletoclick(idx) {
        navigate("/product")
        setName(idx)
    }


    return (
        <div>
            <div className='p-6 text-center mb-6'>
                <form>
                    <input type="text" onChange={(e) => setSdata(e.target.value)} value={sdata} placeholder='Search here' className=' p-2 rounded-xl w-1/3 mr-3 border outline-none' />
                    <button onClick={getData} type="submit" className='bg-[#FF7F32] px-6 py-2 rounded-xl  font-bold text-xl'>searc here</button>
                </form>
            </div>
            <div className='lg:flex flex-wrap gap-4 justify-center'>
                {
                    recipe.filter(item => item.cuisine !== "Pakistani").map((item, idx) => (
                        <div key={idx} className='bg-[#1A1A1A] lg:w-1/5 p-4 rounded-2xl cursor-pointer hvr' onClick={() => handletoclick(item.name)}>
                            <img src={item.image} alt="" className='size-60  rounded-2xl object-cover' />
                            <h1 className='text-white font-bold text-xl mt-4'>{item.name}</h1>
                            <h2 className='mt-1 bg-[#87cefa40] px-3 py-1 rounded-xl text-white inline-flex text-sm'>{item.cuisine}</h2>
                        </div>
                    ))
                }
            </div>



        </div>
    )
}

export default Home