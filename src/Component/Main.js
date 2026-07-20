import React, { useState } from 'react'
import Meal from './Meal';

const Main = () => {

    const [data,setdata] = useState();

    const [search, setsearch] = useState("");

    const [msg, setmsg] = useState("Search and Get Recipes");

    const handleinput = (e) =>{
        setsearch(e.target.value)
    }

    const fun = async() =>{
        if (search=== ""){
            setmsg("Le me know what are u craving about😭")
        }
        else{
            const get = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`)
            const jsondata = await get.json();
            console.log(jsondata)
            if(jsondata.meals && jsondata.meals.length>0){
                setdata(jsondata.meals)
                setmsg("")
            }else{
                setdata([]);
                setmsg(<div className='nomsg'>{'Oops, No Such Dishes Found !'}</div>)
            }
        }
    }

    const handlekeydown = (e) =>{
        if (e.key === "Enter"){
            fun()
        }
    }

  return (
    <>
        <h1 className='head'>What are you Craving about ?</h1>
        <div className='container'>
            <div className='search-bar'>
                <input type='text' placeholder='Just Name the Dish' onChange={handleinput} onKeyDown={handlekeydown}/>
                <button onClick={fun}>Search</button>
            </div>
            <h4 className='msg'>{msg}</h4>
            <div>
                <Meal detail={data}/>
            </div>
        </div>
    </>
  )
}

export default Main
