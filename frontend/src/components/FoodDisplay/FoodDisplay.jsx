import React, { useContext } from 'react'
import './FoodDisplay.css'
import FoodItem from '../FoodItem/FoodItem'
import { StoreContext } from '../../Context/StoreContext'

const SkeletonCard = () => (
  <div className="skeleton-card">
    <div className="skeleton-img"></div>
    <div className="skeleton-body">
      <div className="skeleton-line wide"></div>
      <div className="skeleton-line medium"></div>
      <div className="skeleton-line narrow"></div>
    </div>
  </div>
)

const FoodDisplay = ({ category }) => {

  const { food_list, foodLoading, searchQuery } = useContext(StoreContext);

  const filtered = food_list.filter(item => {
    const matchCategory = category === "All" || category === item.category;
    const matchSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div className='food-display' id='food-display'>
      <h2>{searchQuery ? `Results for "${searchQuery}"` : "Top dishes near you"}</h2>
      <div className='food-display-list'>
        {foodLoading
          ? Array(8).fill(null).map((_, i) => <SkeletonCard key={i} />)
          : filtered.length > 0
            ? filtered.map(item => (
              <FoodItem key={item._id} image={item.image} name={item.name} desc={item.description} price={item.price} id={item._id} />
            ))
            : <p className="food-display-empty">No dishes found.</p>
        }
      </div>
    </div>
  )
}

export default FoodDisplay
