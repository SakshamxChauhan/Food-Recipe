import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

//useparams jo bhi path ke andar ka parameter hota h usko lake humko deta h

const Mealinfo = () => {
    
    const [info, setinfo] = useState();
    const {mealid} = useParams();

    // 2. Wrap the fetch logic inside useEffect
    useEffect(() => {
        const op = async() =>{
            const get = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`);
            const jsonData = await get.json();
            setinfo(jsonData.meals[0]);
        }
        
        if(mealid !== ""){
            op();
        }
    }, [mealid]); // 3. The dependency array ensures this only runs when mealid changes

  return (
    <div>
        {!info ? "" :
            <div className='mealInfo'>
                <img src={info.strMealThumb} alt=""/>
                <div className='info'>
                    <h1>Recipe Detail</h1>
                    <button>{info.strMeal}</button>
                    <h2>Instructions</h2>
                    <p>{info.strInstructions}</p>
                </div>
            </div>
        }
    </div>
  )
}

export default Mealinfo