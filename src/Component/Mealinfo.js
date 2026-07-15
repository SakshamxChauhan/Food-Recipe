import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
//useparams jo bhi path ke andar ka parameter hota h usko lake humko deta h

const Mealinfo = () => {
    
    // console.log(mealid);

    const [info, setinfo] = useState();
    const {mealid} = useParams();

    const op = async() =>{
        const get = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`);
        const jsonData = await get.json();
        // console.log(jsonData.meals[0]);
        setinfo(jsonData.meals[0]);
    }
    if(mealid!=""){
        op()
    }
  return (
    <div>
        {!info ? "" :
            <div className='mealInfo'>
                <img src={info.strMealThumb} />
                <div className='info'>
                    <h1>Recipe Detail</h1>
                    <button>{info.strMeal}</button>
                    <h2>Instructions</h2>
                    <h4>{info.strInstructions}</h4>
                </div>
            </div>
        }
    </div>
  )
}

export default Mealinfo
