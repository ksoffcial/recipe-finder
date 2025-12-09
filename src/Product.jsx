import React, { useEffect, useState } from 'react'

const Product = ({ name }) => {
    const [data, setData] = useState([])
    async function getData() {
        const recipedata = await fetch(`https://dummyjson.com/recipes/search?q=${name}`)
        const finalData = await recipedata.json()
        console.log(finalData.recipes)
        setData(finalData.recipes)
    }

    useEffect(() => {
        getData()
    }, [])
    return (
        <div className='mx-10    bg-white/20 mt-5'>
            {
                data.map((item, idx) => (
                    <div className='flex gap-x-20 p-4'>
                        <div>
                            <img src={item.image} alt="" className='size-80 rounded-full object-cover' />
                            <div className='bg-white/20 mt-2 px-4 py-3 rounded-xl'>
                                <h2 className='text-black font-bold text-3xl mb-2'>Ingredients</h2>
                                {
                                    item.ingredients.map(ingt => (<h1>{ingt}</h1>))
                                }
                            </div>
                        </div>
                        <div>
                            <h1 className='text-7xl font-bold my-16'>{item.name}</h1>
                            <div className='bg-white/20 px-4 py-3 rounded-xl'>
                                <h2 className='font-bold text-3xl mb-2 text-black'>Preparation </h2>
                                {
                                    item.instructions.map((inst,idx) => (<h2 className='mb-2'>{idx+1} . {inst}</h2>))
                                }
                                <div>
                                    <h2>Cuisine : {item.cuisine}</h2>
                                    <h2>Time : {item.prepTimeMinutes}</h2>
                                    <h2>Difficulty : {item.difficulty}</h2>
                                </div>
                            </div>

                        </div>
                    </div>
                ))
            }
        </div>
    )
}

export default Product