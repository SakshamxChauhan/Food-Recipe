import React from 'react'
import { NavLink } from 'react-router-dom';

const Meal = ({detail}) => {
    // console.log(detail);
  return (
    <div className='meals'>
        {!detail ? "" : detail.map((curr)=>{
            return (
                <div className='mealImg'>
                    <img src={curr.strMealThumb} alt="Noimg"/>
                    <p>{curr.strMeal}</p>
                    <p>{curr.strCategory}</p>
                    <p>{curr.strArea}</p>
                    <NavLink to={`/${curr.idMeal}`}><button>Recipe</button></NavLink>
                </div>
            )
        })

        }
    </div>
  )
}

export default Meal
